import { TableRow, EmptyRow } from '../components/AdminTable'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { request } from '../utils/api'
import { useAdminSession } from './useAdminSession'
import { useResource } from './useResource'
import { localDate } from './usePreviewBooking'

const text = (children) => ({ children })
const formatStatus = (status) => status?.toLowerCase().replaceAll(' ', '-')
const fullName = (item) => [item.first_name, item.last_name].filter(Boolean).join(' ')
const groomerName = (item) =>
  [item.staff_first_name, item.staff_last_name].filter(Boolean).join(' ') || 'Unassigned'

function useMutation() {
  const [revision, setRevision] = useState(0)
  async function mutate(path, method, message, body) {
    if (!window.confirm(message)) return
    try {
      await request(path, { authenticated: true, method, body })
      setRevision((current) => current + 1)
    } catch (error) {
      window.alert(error.message)
    }
  }
  return [revision, mutate]
}

function usePagination(rows) {
  const [selectedPage, setPage] = useState(1)
  const pages = Math.ceil(rows.length / 5)
  const page = Math.min(selectedPage, pages || 1)
  return {
    rows: rows.slice((page - 1) * 5, page * 5),
    buttons: Array.from({ length: pages }, (_, index) => index + 1).map((number) => (
      <button
        type="button"
        key={number}
        className={number === page ? 'active-page' : undefined}
        aria-current={number === page ? 'page' : undefined}
        onClick={() => setPage(number)}
      >
        {number}
      </button>
    )),
    reset: () => setPage(1),
  }
}

const configuration = {
  service: {
    label: 'Services',
    path: '/api/services',
    all: '/admin/all',
    key: 'service_id',
    url: 'service-form-edit',
    values: (item) => [
      item.service_id,
      item.service_name,
      item.category,
      item.description,
      '₱' + item.price,
      item.duration_minutes + ' mins',
    ],
  },
  package: {
    label: 'Packages',
    path: '/api/packages',
    all: '/admin/all',
    key: 'package_id',
    url: 'package-form-edit',
    values: (item) => [
      item.package_id,
      item.package_name,
      item.description,
      '₱' + item.package_price,
      item.package_duration_minutes + ' mins',
    ],
  },
  staff: {
    label: 'Groomers',
    path: '/api/admin/groomers',
    all: '/all',
    key: 'staff_id',
    url: 'admin-staff-form-edit',
    values: (item) => [
      item.staff_id,
      fullName(item),
      item.specialization,
      item.phone_number,
      item.email || '—',
    ],
  },
}

function useCatalogTable(type, search = '', view) {
  const config = configuration[type]
  const [archive, setArchive] = useState(false)
  const [revision, mutate] = useMutation()
  const resource = useResource(
    config.path + (archive ? config.all : ''),
    archive || type === 'staff',
    revision,
  )
  const rows = (resource.data ?? []).filter((item) =>
    config.values(item).join(' ').toLowerCase().includes(search.toLowerCase()),
  )
  const page = usePagination(rows)
  const children = page.rows.length ? (
    page.rows.map((item) => {
      const id = item[config.key]
      const restore = Number(item.active_flag) === 0
      return (
        <TableRow
          key={id}
          values={config.values(item)}
          actions={
            <>
              {view && (
                <button className="view-btn" onClick={() => view(id)}>
                  View
                </button>
              )}
              {!restore && (
                <Link className="edit-btn" to={`/admin/${config.url}?id=${id}`}>
                  Edit
                </Link>
              )}
              <button
                className={restore ? 'restore-btn' : 'delete-btn'}
                onClick={() =>
                  mutate(
                    config.path + '/' + id + (restore ? '/restore' : ''),
                    restore ? 'PUT' : 'DELETE',
                    restore ? 'Restore this record?' : 'Archive this record?',
                  )
                }
              >
                {restore ? 'Restore' : 'Archive'}
              </button>
            </>
          }
        />
      )
    })
  ) : (
    <EmptyRow columns={type === 'service' ? 7 : 6} resource={resource} />
  )
  return {
    [type + 'ArchiveToggle']: {
      checked: archive,
      onChange: (event) => {
        setArchive(event.target.checked)
        page.reset()
      },
    },
    [type + 'ToggleText']: text(`Showing ${archive ? 'All' : 'Active'} ${config.label}`),
    [type + 'Count']: text(rows.length),
    [type === 'staff' ? 'staffTableBody' : type + 'Table']: text(children),
    [type === 'staff' ? 'pagination' : type + 'Pagination']: text(page.buttons),
  }
}

export function useAdminServices() {
  const session = useAdminSession()
  const services = useCatalogTable('service')
  const packages = useCatalogTable('package')
  return { ...session, ...services, ...packages }
}

export function useAdminStaff() {
  const session = useAdminSession()
  const [search, setSearch] = useState('')
  const [view, setView] = useState(null)
  const table = useCatalogTable('staff', search, setView)
  const details = useResource(view ? '/api/admin/groomers/' + view : null, true)
  const schedule = useResource(view ? '/api/admin/groomers/' + view + '/availability' : null, true)
  const item = details.data
  return {
    ...session,
    ...table,
    searchInput: { value: search, onChange: (event) => setSearch(event.target.value) },
    staffModal: {
      className: 'modal',
      style: { display: view ? 'flex' : 'none' },
      role: 'dialog',
      'aria-label': 'Groomer details',
      onClick: (event) => {
        if (event.target === event.currentTarget) setView(null)
      },
    },
    closeStaff: { onClick: () => setView(null), 'aria-label': 'Close groomer details' },
    detailsContainer: text(
      item ? (
        <>
          <h3>{fullName(item)}</h3>
          <p>{item.specialization}</p>
          <p>{item.email}</p>
          <p>{item.phone_number}</p>
          <p>Hired: {item.hire_date && new Date(item.hire_date).toLocaleDateString()}</p>
          <p>Daily capacity: {item.max_daily_appointments}</p>
          <h4>Availability</h4>
          <table>
            <thead>
              <tr>
                <th>Day</th>
                <th>Start</th>
                <th>End</th>
              </tr>
            </thead>
            <tbody>
              {schedule.data?.map((slot) => (
                <TableRow
                  key={slot.day_of_week}
                  values={[slot.day_of_week, slot.start_time, slot.end_time]}
                />
              ))}
            </tbody>
          </table>
        </>
      ) : (
        details.error?.message || 'Loading...'
      ),
    ),
  }
}

const nextStatus = {
  Scheduled: ['Check In', 'Checked In'],
  'Checked In': ['Start', 'In Progress'],
  'In Progress': ['Ready', 'Ready for Pickup'],
  'Ready for Pickup': ['Complete', 'Completed'],
}

export function useAdminAppointments() {
  const session = useAdminSession()
  const [params] = useSearchParams()
  const [filters, setFilters] = useState({
    searchInput: '',
    statusFilter: 'all',
    dateFilter: 'all',
  })
  const [revision, mutate] = useMutation()
  const resource = useResource('/api/admin/appointments', true, revision)
  const [now] = useState(Date.now)
  const today = localDate()
  const focus = params.get('id')
  const rows = (resource.data ?? [])
    .filter((item) => {
      const date = new Date(item.start_datetime).toLocaleDateString('sv-SE')
      return (
        (filters.statusFilter === 'all' || item.status === filters.statusFilter) &&
        (filters.dateFilter === 'all' ||
          (filters.dateFilter === 'today'
            ? date === today
            : filters.dateFilter === 'month'
              ? date.slice(0, 7) === today.slice(0, 7)
              : new Date(item.start_datetime) >= now &&
                new Date(item.start_datetime) - now <= 604_800_000)) &&
        (item.pet_name + ' ' + fullName(item))
          .toLowerCase()
          .includes(filters.searchInput.toLowerCase())
      )
    })
    .sort(
      (a, b) =>
        Number(String(b.appointment_id) === focus) - Number(String(a.appointment_id) === focus),
    )
  const page = usePagination(rows)
  return {
    ...session,
    ...Object.fromEntries(
      Object.keys(filters).map((key) => [
        key,
        {
          value: filters[key],
          onChange: (event) => {
            setFilters({ ...filters, [key]: event.target.value })
            page.reset()
          },
        },
      ]),
    ),
    appointmentPagination: text(page.buttons),
    appointmentTableBody: text(
      page.rows.length ? (
        page.rows.map((item) => {
          const id = item.appointment_id
          const path = '/api/admin/appointments/' + id
          const date = new Date(item.start_datetime)
          const [label, status] = nextStatus[item.status] ?? [item.status]
          const payment = (
            <select
              className={`payment-select ${formatStatus(item.payment_status)}`}
              aria-label="Payment status"
              value={item.payment_status || 'Pending'}
              disabled={item.status !== 'Completed'}
              onChange={(event) =>
                mutate(path + '/payment', 'PUT', 'Change payment status?', {
                  payment_status: event.target.value,
                })
              }
            >
              <option>Pending</option>
              <option>Paid</option>
            </select>
          )
          return (
            <TableRow
              key={id}
              id={'appointment-' + id}
              highlight={String(id) === focus}
              values={[
                id,
                item.pet_name,
                fullName(item),
                date.toLocaleDateString(),
                date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                groomerName(item),
                item.items || '—',
                <span className={`status-badge ${formatStatus(item.status)}`}>{item.status}</span>,
                payment,
                '₱' + item.total_price,
              ]}
              actions={
                <>
                  <button
                    className="update-btn"
                    disabled={!status}
                    onClick={() =>
                      mutate(path + '/status', 'PUT', `Change status to ${status}?`, { status })
                    }
                  >
                    {label}
                  </button>
                  <button
                    className="cancel-btn"
                    disabled={['Completed', 'Cancelled'].includes(item.status)}
                    onClick={() => mutate(path, 'DELETE', 'Cancel this appointment?')}
                  >
                    Cancel
                  </button>
                </>
              }
            />
          )
        })
      ) : (
        <EmptyRow columns={11} resource={resource} />
      ),
    ),
  }
}
