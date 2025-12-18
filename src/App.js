import React, { useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
// import { AuthContext } from './context/AuthContext'
import './styles.css'

const App = () => {

  const [user, setUser] = useState();
  const [name,setName] = useState();
  // console.log(user);
  // const [loggedInUserData, setLoggedInUserData] = useState(null)
  // const [userData, SetUserData] = useContext(AuthContext)

  // useEffect(() => {
  //   const loggedInUser = localStorage.getItem('loggedInUser')

  //   if (loggedInUser) {
  //     const userData = JSON.parse(loggedInUser)
  //     setUser(userData.role)
  //     setLoggedInUserData(userData.data)
  //   }

  // }, [])


  // const handleLogin = (email, password) => {
  //   if (email === 'admin@me.com' && password === '123') {
  //     setUser('admin')
  //     localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }))
  //   } else if (userData) {
  //     const employee = userData.employees.find((e) => email === e.email && e.password === password)
  //     if (employee) {
  //       setUser('employee')
  //       setLoggedInUserData(employee)
  //       localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: employee }))
  //     }
  //   }
  //   else {
  //     alert("Invalid Credentials")
  //   }
  // }

  return (
    <>
      {!user ? <Login handleLogin={setUser} handleName={setName} /> : ''}
      {user === 'ADMIN' ? <AdminDashboard name={name} changeUser={setUser} /> : (user === 'EMPLOYEE' ? <EmployeeDashboard name={name} changeUser={setUser} /> : null)}
    </>
  )
}

export default App
