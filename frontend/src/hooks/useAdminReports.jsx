import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import ReportChart from '../components/ReportChart'
import { useAdminSession } from './useAdminSession'
import { useResource } from './useResource'
import { localDate } from './usePreviewBooking'

const plugins = [dayGridPlugin]
const text = (children) => ({ children })
const money = (value) =>
  new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(Number(value) || 0)

export function useAdminDashboard() {
  const [month, setMonth] = useState(() => localDate().slice(0, 7))
  const session = useAdminSession()
  const { data, error } = useResource('/api/admin/stats?month=' + encodeURIComponent(month), true)
  const upcoming = data?.upcoming ?? []
  const activity = data?.activity ?? []
  return {
    ...session,
    ...Object.fromEntries(
      Object.entries(data?.stats ?? {}).map(([key, value]) => [
        key,
        text(
          ['todayRevenue', 'monthlyRevenue', 'averageSale'].includes(key)
            ? money(value)
            : (value ?? 0),
        ),
      ]),
    ),
    reportMonth: {
      value: month,
      onChange: (event) => setMonth(event.target.value || localDate().slice(0, 7)),
    },
    lastUpdated: text(error ? error.message : data ? new Date().toLocaleString() : 'Loading...'),
    salesChart: text(
      <ReportChart
        id="salesChart"
        type="line"
        label="Daily revenue"
        rows={data?.reports?.monthlySales}
        category="day"
        metric="revenue"
      />,
    ),
    servicesChart: text(
      <ReportChart
        id="servicesChart"
        type="bar"
        label="Most availed services"
        rows={data?.reports?.mostAvailedServices}
        category="name"
        metric="total"
      />,
    ),
    upcomingTable: text(
      upcoming.length ? (
        upcoming.map((item) => (
          <tr key={item.appointment_id ?? item.pet_name + item.start_datetime}>
            <td>
              {new Date(item.start_datetime).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </td>
            <td>{item.pet_name}</td>
            <td>
              {item.first_name} {item.last_name}
            </td>
            <td>
              {item.staff_first_name
                ? item.staff_first_name + ' ' + item.staff_last_name
                : 'Unassigned'}
            </td>
          </tr>
        ))
      ) : (
        <tr>
          <td colSpan={4}>No upcoming appointments</td>
        </tr>
      ),
    ),
    activityList: text(
      activity.length ? (
        activity.map((item) => (
          <div
            className="activity-item"
            key={item.appointment_id ?? item.pet_name + item.updated_at}
          >
            <strong>{item.pet_name}</strong>
            <span>
              Status: <b>{item.status}</b>
            </span>
            <small>{new Date(item.updated_at).toLocaleString()}</small>
          </div>
        ))
      ) : (
        <p>No recent activity</p>
      ),
    ),
  }
}

export function useAdminCalendar() {
  const session = useAdminSession()
  const navigate = useNavigate()
  const [event, setEvent] = useState(null)
  const { data, error, loading } = useResource('/api/admin/appointments/calendar', true)
  return {
    ...session,
    calendar: text(
      error ? (
        <p role="alert">{error.message}</p>
      ) : loading ? (
        <p role="status">Loading calendar...</p>
      ) : (
        <FullCalendar
          plugins={plugins}
          initialView="dayGridMonth"
          height="auto"
          events={data || []}
          eventClick={(selection) => setEvent(selection.event)}
        />
      ),
    ),
    appointmentModal: {
      className: event ? 'modal show' : 'modal',
      role: 'dialog',
      'aria-label': 'Appointment details',
      onClick: (click) => {
        if (click.target === click.currentTarget) setEvent(null)
      },
    },
    closeModal: { onClick: () => setEvent(null) },
    modalPet: text(event?.title),
    modalOwner: text(event?.extendedProps.owner),
    modalGroomer: text(event?.extendedProps.groomer),
    modalService: text(event?.extendedProps.items || '—'),
    modalStatus: text(event?.extendedProps.status),
    manageBtn: {
      onClick: () => navigate('/admin/admin-appointment?id=' + encodeURIComponent(event.id)),
    },
  }
}
