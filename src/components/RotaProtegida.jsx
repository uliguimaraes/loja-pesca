import { Navigate, Outlet, useLocation } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

export default function RotaProtegida() {
  const { usuario } = useAuth()
  const local = useLocation()

  if (!usuario) {
    // guarda de onde veio para voltar depois do login
    return <Navigate to="/login" replace state={{ de: local.pathname }} />
  }

  return <Outlet />
}