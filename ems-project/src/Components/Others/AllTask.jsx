import React, { useContext } from 'react'
import { AuthContext } from '../../Context/AuthProvider'

const AllTask = () => {
    const [userData,setUserData] = useContext(AuthContext)
    
  return (
    <div className='bg-[#1c1c1c] mt-5 rounded p-5'>
        <div className='bg-red-400 mb-3 py-2 px-4 flex justify-between rounded'>
            <h2 className='w-1/5 text-lg font-medium'>Employee Name</h2>
            <h3 className='w-1/5 text-lg font-medium'>New Task</h3>
            <h5 className='w-1/5 text-lg font-medium'>Active Task </h5>
            <h5 className='w-1/5 text-lg font-medium '>Completed </h5>
            <h5 className='w-1/5 text-lg font-medium'>Failed </h5>
        </div>
        <div className=''> 
            {userData.map(function(e,idx){
            return <div key={idx}
            className='border-2 mb-2 py-2 px-4 flex justify-between rounded bg-emerald-500'>
            <h2 className='w-1/5 text-lg font-medium '>{e.firstName}</h2>
            <h3 className='w-1/5 text-lg font-medium text-blue-600'>{e.taskNumbers.newTask }</h3>
            <h5 className='w-1/5 text-lg font-medium'>{e.taskNumbers.active } </h5>
            <h5 className='w-1/5 text-lg font-medium text-yellow-600'>{e.taskNumbers.completed }  </h5>
            <h5 className='w-1/5 text-lg font-medium text-red-600'>{e.taskNumbers.failed }  </h5>
        </div>
        })}
        </div>
        
        

        
    </div>
  )
}

export default AllTask