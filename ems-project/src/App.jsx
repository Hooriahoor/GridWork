import React from 'react'
import { useEffect, useState, useContext } from 'react'

import { setLocalStorage } from './Utils/localStorage'

import Login from './Components/Auth/Login'
import EmployeeDashboard from './Components/Dashboard/EmployeeDashboard'
import AdminDashboard from './Components/Dashboard/AdminDashboard'

import { AuthContext } from './Context/AuthProvider'

const App = () => {

  const [user, setUser] = useState(null)

  const [loggedInUserData, setLoggedInUserData] = useState(null)

  const [userData, setUserData] = useContext(AuthContext)

  useEffect(() => {

    localStorage.clear()

    setLocalStorage()

    const loggedInUser = localStorage.getItem('loggedInUser')

    if (loggedInUser) {

      const userData = JSON.parse(loggedInUser)

      setUser(userData.role)

      setLoggedInUserData(userData.data)
    }

  }, [])

  const handleLogin = (email, password) => {

    if (
      email === 'admin@example.com' &&
      password === '123'
    ) {

      setUser('admin')

      localStorage.setItem(
        'loggedInUser',
        JSON.stringify({
          role: 'admin'
        })
      )

    }

    else if (userData) {

      const employee = userData.find(
        (e) =>
          e.email === email &&
          e.password === password
      )

      if (employee) {

        setUser('employee')

        setLoggedInUserData(employee)

        localStorage.setItem(
          'loggedInUser',
          JSON.stringify({
            role: 'employee',
            data: employee
          })
        )

      } else {

        alert('Invalid Credentials')
      }
    }
  }

  return (
    <>

      {
        !user &&
        <Login handleLogin={handleLogin} />
      }

      {
        user === 'admin'
          ? <AdminDashboard changeUser={setUser} />

          : user === 'employee'
            ? <EmployeeDashboard
                changeUser={setUser}
                data={loggedInUserData}
              />

            : null
      }

    </>
  )
}

export default App