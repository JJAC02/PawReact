import { Suspense } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import { routes } from './data/routes'

// function ProtectedPage({ path, Component }) {
//   const admin = path.startsWith('/admin/') && !path.endsWith('admin-login.html')
//   const customer = [
//     '/customer/dashboard-dev.html',
//     '/customer/add-pets-menu.html',
//     '/customer/appointments-menu.html',
//     '/customer/booking.html',
//   ].includes(path)
//   if ((admin || customer) && !localStorage.getItem('token')) {
//     return <Navigate replace to={admin ? '/admin' : '/login.html'} />
//   }
//   return <Component />
// }

function ProtectedPage({ path, Component }) {
  const admin = path.startsWith('/admin/') && path !== '/admin'
  const customer = path.startsWith('/customer/')

  if ((admin || customer) && !localStorage.getItem('token')) {
    return <Navigate replace to={admin ? '/admin' : '/login'} />
  }

  return <Component />
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<p role="status">Loading Pawlendar...</p>}>
        <Routes>
          {routes.map(({ path, Component }) => (
            <Route
              key={path}
              path={path}
              element={<ProtectedPage key={path} path={path} Component={Component} />}
            />
          ))}
          {/* <Route path="/public/login" element={<Navigate replace to="/login" />} />
          <Route path="/public/" element={<Navigate replace to="/" />} />
          <Route
            path="/customer/appointment-list.html"
            element={<Navigate replace to="/customer/appointments" />}
          /> */}
          <Route
            path="*"
            element={
              <main>
                <h1>Page not found</h1>
                <Link to="/">Return to Pawlendar</Link>
              </main>
            }
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
