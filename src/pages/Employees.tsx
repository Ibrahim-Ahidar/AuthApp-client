import { useEffect, useState, type FormEvent } from 'react'
import useAxiosPrivate from '../hooks/useAxiosPrivate'
import useAuth from '../hooks/useAuth'
import { ROLES } from '../utils/roles'

type Employee = {
  _id: string
  firstname: string
  lastname: string
}

function Employees() {
  const axiosPrivate = useAxiosPrivate()
  const { auth } = useAuth()

  const canEdit = auth.roles.includes(ROLES.editor) || auth.roles.includes(ROLES.admin)
  const canDelete = auth.roles.includes(ROLES.admin)

  const [employees, setEmployees] = useState<Employee[]>([])
  const [firstname, setFirstname] = useState('')
  const [lastname, setLastname] = useState('')
  const [editingId, setEditingId] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const fetchEmployees = async () => {
    try {
      const response = await axiosPrivate.get('/employees')
      setEmployees(response.data as Employee[])
    } catch (err) {
      setError('Failed to load employees')
      console.error(err)
    }
  }

  useEffect(() => {
    void fetchEmployees()
  }, [])

  const resetForm = () => {
    setFirstname('')
    setLastname('')
    setEditingId('')
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!canEdit) return
    setIsLoading(true)
    setError('')
    try {
      if (editingId) {
        await axiosPrivate.put('/employees', { id: editingId, firstname, lastname })
      } else {
        await axiosPrivate.post('/employees', { firstname, lastname })
      }
      resetForm()
      await fetchEmployees()
    } catch (err) {
      setError('Save failed. Check your permissions.')
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleEdit = (employee: Employee) => {
    if (!canEdit) return
    setEditingId(employee._id)
    setFirstname(employee.firstname)
    setLastname(employee.lastname)
  }

  const handleDelete = async (id: string) => {
    if (!canDelete) return
    setError('')
    try {
      await axiosPrivate.delete('/employees', {
        data: { id },
      })
      await fetchEmployees()
      if (editingId === id) {
        resetForm()
      }
    } catch (err) {
      setError('Delete failed. Admin role is required.')
      console.error(err)
    }
  }

  return (
    <section className="card">
      <h2>Employees CRUD</h2>
      {canEdit ? (
        <form onSubmit={handleSubmit} className="employee-form">
          <label htmlFor="firstname">First name</label>
          <input
            id="firstname"
            value={firstname}
            onChange={(event) => setFirstname(event.target.value)}
            required
          />
          <label htmlFor="lastname">Last name</label>
          <input
            id="lastname"
            value={lastname}
            onChange={(event) => setLastname(event.target.value)}
            required
          />
          <div className="row">
            <button type="submit" disabled={isLoading}>
              {editingId ? 'Update employee' : 'Add employee'}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm}>
                Cancel edit
              </button>
            )}
          </div>
        </form>
      ) : (
        <p>View only mode: you can see employees but cannot edit or delete.</p>
      )}

      {error && <p className="error">{error}</p>}

      <ul className="employee-list">
        {employees.map((employee) => (
          <li key={employee._id}>
            <span>
              {employee.firstname} {employee.lastname}
            </span>
            <div className="row">
              {canEdit && (
                <button type="button" onClick={() => handleEdit(employee)}>
                  Edit
                </button>
              )}
              {canDelete && (
                <button type="button" onClick={() => handleDelete(employee._id)}>
                  Delete
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Employees
