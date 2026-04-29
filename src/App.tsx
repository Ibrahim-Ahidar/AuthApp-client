import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.tsx'
import PersistLogin from './components/PersistLogin.tsx'
import RequireAuth from './components/RequireAuth.tsx'
import Login from './pages/Login.tsx'
import Register from './pages/Register.tsx'
import Employees from './pages/Employees.tsx'
import Dashboard from './pages/Dashboard.tsx'
import Unauthorized from './pages/Unauthorized.tsx'
import Missing from './pages/Missing.tsx'
import { ROLES } from './utils/roles'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="unauthorized" element={<Unauthorized />} />

        <Route element={<PersistLogin />}>
          <Route
            element={<RequireAuth allowedRoles={[ROLES.user, ROLES.editor, ROLES.admin]} />}
          >
            <Route index element={<Dashboard />} />
          </Route>

          <Route
            element={<RequireAuth allowedRoles={[ROLES.user, ROLES.editor, ROLES.admin]} />}
          >
            <Route path="employees" element={<Employees />} />
          </Route>
        </Route>

        <Route path="*" element={<Missing />} />
      </Route>
    </Routes>
  )
}

export default App
