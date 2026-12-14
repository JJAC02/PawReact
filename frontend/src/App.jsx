import { Suspense } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { legacyRedirects, routes } from './data/routes'

function ProtectedPage({ path, Component }) {
  const admin = path.startsWith('/admin/')
  const customer = [
    '/customer/dashboard-dev',
    '/customer/add-pets-menu',
    '/customer/appointments-menu',
    '/customer/booking',
  ].includes(path)
  if ((admin || customer) && !localStorage.getItem('token')) {
    return <Navigate replace to={admin ? '/admin' : '/login'} />
  }
  return <Component />
}

function LegacyRedirect({ to }) {
  const { search, hash } = useLocation()
  return <Navigate replace to={{ pathname: to, search, hash }} />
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
          {legacyRedirects.map(({ from, to }) => (
            <Route key={from} path={from} element={<LegacyRedirect to={to} />} />
          ))}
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
