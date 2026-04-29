import { Navigate, Outlet, useLocation } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

type RequireAuthProps = {
  allowedRoles: number[]
}

function RequireAuth({ allowedRoles }: RequireAuthProps) {
  const { auth } = useAuth()
  const location = useLocation()

  const hasRole = auth.roles.find((role) => allowedRoles.includes(role))

  if (!auth.accessToken) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (!hasRole) {
    return <Navigate to="/unauthorized" state={{ from: location }} replace />
  }

  return <Outlet />
}

export default RequireAuth
