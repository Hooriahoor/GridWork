import React, { createContext, useState, useEffect } from 'react'
import { getLocalStorage, setLocalStorage } from '../Utils/localStorage'

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {
localStorage.clear()
  const [userData, setUserData] = useState([])

  useEffect(() => {

    setLocalStorage()

    const { employees } = getLocalStorage()

    setUserData(employees)

  }, [])

  return (

    <AuthContext.Provider value={[userData, setUserData]}>

      {children}

    </AuthContext.Provider>

  )
}

export default AuthProvider