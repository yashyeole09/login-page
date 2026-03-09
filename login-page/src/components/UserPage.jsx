import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './UserPage.css'

export default function UserPage() {
  const [users, setUsers] = useState([])
  const [newUserEmail, setNewUserEmail] = useState('')
  const [newUserName, setNewUserName] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const currentUserEmail = localStorage.getItem('userEmail')
  const navigate = useNavigate()
  
  // Initialize with some default users
  useEffect(() => {
    const storedUsers = localStorage.getItem('usersList')
    if (storedUsers) {
      setUsers(JSON.parse(storedUsers))
    } else {
      const defaultUsers = [
        { id: 1, email: 'john@example.com', name: 'John Doe' },
        { id: 2, email: 'jane@example.com', name: 'Jane Smith' },
        { id: 3, email: 'bob@example.com', name: 'Bob Johnson' }
      ]
      setUsers(defaultUsers)
      localStorage.setItem('usersList', JSON.stringify(defaultUsers))
    }
  }, [])

  const handleAddUser = (e) => {
    e.preventDefault()
    
    if (!newUserEmail || !newUserName) {
      setError('Please fill in all fields')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newUserEmail)) {
      setError('Please enter a valid email')
      return
    }

    // Check if user already exists
    if (users.some(user => user.email === newUserEmail)) {
      setError('User with this email already exists')
      return
    }

    const newUser = {
      id: users.length + 1,
      email: newUserEmail,
      name: newUserName
    }

    const updatedUsers = [...users, newUser]
    setUsers(updatedUsers)
    localStorage.setItem('usersList', JSON.stringify(updatedUsers))

    setNewUserEmail('')
    setNewUserName('')
    setError('')
    setSuccess('User added successfully!')
    setTimeout(() => setSuccess(''), 3000)
  }

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('userEmail')
    localStorage.removeItem('userName')
    navigate('/')
  }

  const handleDeleteUser = (id) => {
    const updatedUsers = users.filter(user => user.id !== id)
    setUsers(updatedUsers)
    localStorage.setItem('usersList', JSON.stringify(updatedUsers))
  }

  return (
    <div className="user-page-container">
      <div className="header">
        <div className="user-info">
          <h1>Welcome, {currentUserEmail}</h1>
          <p className="subtitle">User Management Dashboard</p>
        </div>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>

      <div className="content">
        {/* Add New User Section */}
        <div className="add-user-section">
          <h2>Add New User</h2>
          <form onSubmit={handleAddUser} className="add-user-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="userName">Name:</label>
                <input
                  type="text"
                  id="userName"
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  placeholder="Enter full name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="userEmail">Email:</label>
                <input
                  type="email"
                  id="userEmail"
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  placeholder="Enter email"
                />
              </div>
            </div>
            
            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}
            
            <button type="submit" className="add-user-btn">Add User</button>
          </form>
        </div>

        {/* Users List Section */}
        <div className="users-list-section">
          <h2>Users List ({users.length})</h2>
          {users.length === 0 ? (
            <p className="no-users">No users found</p>
          ) : (
            <div className="users-table">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <button
                          className="delete-btn"
                          onClick={() => handleDeleteUser(user.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}