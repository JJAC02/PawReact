
import { lazy } from 'react'

const AdminAppointment = lazy(() => import('../pages/AdminAppointment.jsx'))
const AdminCalendar = lazy(() => import('../pages/AdminCalendar.jsx'))
const AdminDashboard = lazy(() => import('../pages/AdminDashboard.jsx'))
const AdminLogin = lazy(() => import('../pages/AdminLogin.jsx'))
const AdminServices = lazy(() => import('../pages/AdminServices.jsx'))
const AdminStaffFormEdit = lazy(() => import('../pages/AdminStaffFormEdit.jsx'))
const AdminStaffForm = lazy(() => import('../pages/AdminStaffForm.jsx'))
const AdminStaff = lazy(() => import('../pages/AdminStaff.jsx'))
const PackageForm = lazy(() => import('../pages/PackageForm.jsx'))
const ServiceForm = lazy(() => import('../pages/ServiceForm.jsx'))
const AddPetsMenu = lazy(() => import('../pages/AddPetsMenu.jsx'))
const AppointmentsMenu = lazy(() => import('../pages/AppointmentsMenu.jsx'))
const BookingSummary = lazy(() => import('../pages/BookingSummary.jsx'))
const Booking = lazy(() => import('../pages/Booking.jsx'))
const DashboardDev = lazy(() => import('../pages/DashboardDev.jsx'))
const DateBooking = lazy(() => import('../pages/DateBooking.jsx'))
const LoyalMembership = lazy(() => import('../pages/LoyalMembership.jsx'))
const About = lazy(() => import('../pages/About.jsx'))
const Appointment = lazy(() => import('../pages/Appointment.jsx'))
const Home = lazy(() => import('../pages/Home.jsx'))
const Login = lazy(() => import('../pages/Login.jsx'))
const Registration = lazy(() => import('../pages/Registration.jsx'))
const Service = lazy(() => import('../pages/Service.jsx'))
const StaffDashboard = lazy(() => import('../pages/StaffDashboard.jsx'))
const StaffInfo = lazy(() => import('../pages/StaffInfo.jsx'))

export const routes = [
  { path: '/admin/appointments', Component: AdminAppointment },
  { path: '/admin/calendar', Component: AdminCalendar },
  { path: '/admin/dashboard', Component: AdminDashboard },
  { path: '/admin', Component: AdminLogin },
  { path: '/admin/services', Component: AdminServices },
  { path: '/admin/staff/edit', Component: AdminStaffFormEdit },
  { path: '/admin/staff/new', Component: AdminStaffForm },
  { path: '/admin/staff', Component: AdminStaff },
  { path: '/admin/packages/edit', Component: PackageForm },
  { path: '/admin/packages/new', Component: PackageForm },
  { path: '/admin/services/edit', Component: ServiceForm },
  { path: '/admin/services/new', Component: ServiceForm },
  { path: '/customer/pets', Component: AddPetsMenu },
  { path: '/customer/appointments', Component: AppointmentsMenu },
  { path: '/customer/booking/summary', Component: BookingSummary },
  { path: '/customer/booking', Component: Booking },
  { path: '/customer/dashboard', Component: DashboardDev },
  { path: '/customer/booking/date', Component: DateBooking },
  { path: '/customer/loyalty', Component: LoyalMembership },
  { path: '/about', Component: About },
  { path: '/appointment', Component: Appointment },
  { path: '/', Component: Home },
  { path: '/login', Component: Login },
  { path: '/register', Component: Registration },
  { path: '/services', Component: Service },
  { path: '/staff/dashboard', Component: StaffDashboard },
  { path: '/staff', Component: StaffInfo },
]
