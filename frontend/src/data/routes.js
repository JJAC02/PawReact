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
  { path: '/admin/admin-appointment', Component: AdminAppointment },
  { path: '/admin/admin-calendar', Component: AdminCalendar },
  { path: '/admin/admin-dashboard', Component: AdminDashboard },
  { path: '/admin/admin-services', Component: AdminServices },
  { path: '/admin/admin-staff-form-edit', Component: AdminStaffFormEdit },
  { path: '/admin/admin-staff-form', Component: AdminStaffForm },
  { path: '/admin/admin-staff', Component: AdminStaff },
  { path: '/admin/package-form-edit', Component: PackageForm },
  { path: '/admin/package-form', Component: PackageForm },
  { path: '/admin/service-form-edit', Component: ServiceForm },
  { path: '/admin/service-form', Component: ServiceForm },
  { path: '/customer/add-pets-menu', Component: AddPetsMenu },
  { path: '/customer/appointments-menu', Component: AppointmentsMenu },
  { path: '/customer/booking-summary', Component: BookingSummary },
  { path: '/customer/booking', Component: Booking },
  { path: '/customer/dashboard-dev', Component: DashboardDev },
  { path: '/customer/date-booking', Component: DateBooking },
  { path: '/customer/loyal-membership', Component: LoyalMembership },
  { path: '/about', Component: About },
  { path: '/appointment', Component: Appointment },
  { path: '/login', Component: Login },
  { path: '/registration', Component: Registration },
  { path: '/service', Component: Service },
  { path: '/staff-dashboard', Component: StaffDashboard },
  { path: '/staff-info', Component: StaffInfo },
  { path: '/', Component: Home },
  { path: '/admin', Component: AdminLogin },
]

export const legacyRedirects = [
  ...routes
    .filter(({ path }) => path !== '/' && path !== '/admin')
    .map(({ path }) => ({ from: path + '.html', to: path })),
  { from: '/index.html', to: '/' },
  { from: '/admin/admin-login.html', to: '/admin' },
  { from: '/public/index.html', to: '/' },
  { from: '/public/login.html', to: '/login' },
  { from: '/customer/appointment-list.html', to: '/customer/appointments-menu' },
]
