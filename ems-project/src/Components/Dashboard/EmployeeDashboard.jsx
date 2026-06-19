// // EmployeeDashboard.jsx

// import React from 'react'
// import Header from '../Others/Header'
// import TaskListNumbers from '../Others/TaskListNumbers'
// import TaskList from '../TaskList/TaskList'
// import { setLocalStorage } from '../../Utils/localStorage'

// const EmployeeDashboard = (props) => {
 
//   return (
//     <div className='p-10 bg-[#1C1C1C] h-screen'>

//       <Header changeUser={props.changeUser}  data={props.data}/>

//       <TaskListNumbers data={props.data} />

//       <TaskList data={props.data} />

//     </div>
//   )
// }

// export default EmployeeDashboard


import React, { useContext } from 'react'
import Header from '../Others/Header'
import TaskListNumbers from '../Others/TaskListNumbers'
import TaskList from '../TaskList/TaskList'
import { AuthContext } from '../../Context/AuthProvider'

const EmployeeDashboard = ({ changeUser }) => {

const [userData] = useContext(AuthContext)

const loggedInUser = JSON.parse(
localStorage.getItem('loggedInUser')
)

const employeeData = userData.find(
(e) => e.email === loggedInUser.data.email
)

if (!employeeData) {
return <div>Loading...</div>
}

return ( <div className='p-10 bg-[#1C1C1C] h-screen'>


  <Header
    changeUser={changeUser}
    data={employeeData}
  />

  <TaskListNumbers data={employeeData} />

  <TaskList data={employeeData} />

</div>


)
}

export default EmployeeDashboard
