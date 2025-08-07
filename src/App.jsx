import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { AuthContext } from './context/AuthProvider'

const App = () => {

  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const [userData,SetUserData] = useContext(AuthContext)

  useEffect(()=>{
    const loggedInUser = localStorage.getItem('loggedInUser')
    
    if(loggedInUser){
      const userInfo = JSON.parse(loggedInUser)
      setUser(userInfo.role)
      
      if (userInfo.role === 'employee' && userInfo.data) {
        setLoggedInUserData(userInfo.data)
      }
    }

  },[])

  // Listen for changes in userData context to update loggedInUserData
  useEffect(() => {
    if (userData && user === 'employee') {
      const loggedInUser = localStorage.getItem('loggedInUser')
      if (loggedInUser) {
        const userInfo = JSON.parse(loggedInUser)
        if (userInfo.data) {
          const updatedEmployee = userData.find(emp => emp.email === userInfo.data.email)
          if (updatedEmployee) {
            setLoggedInUserData(updatedEmployee)
            // Update localStorage with fresh data
            localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: updatedEmployee }))
          }
        }
      }
    }
  }, [userData, user])


  const handleLogin = (email, password) => {
    if (email == 'admin@me.com' && password == '123') {
      setUser('admin')
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }))
    } else if (userData) {
      const employee = userData.find((e) => email == e.email && e.password == password)
      if (employee) {
        setUser('employee')
        setLoggedInUserData(employee)
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: employee }))
      } else {
        alert("Invalid Credentials")
      }
    } else {
      alert("Invalid Credentials")
    }
  }

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : null}
      {user == 'admin' ? <AdminDashboard changeUser={setUser} /> : null}
      {user == 'employee' ? <EmployeeDashboard changeUser={setUser} data={loggedInUserData} /> : null}
    </>
  )
}

export default App