import {useState,useContext} from 'react'
import { AuthContext } from '../../Context/AuthProvider'



const CreateTask = () => {
    const [userData,setUserData] = useContext(AuthContext)

    const [taskTitle, setTaskTitle ] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [assignTo, setAssignTo] = useState('')
    const [category, setCategory] = useState('')

    const [newTask,setNewTask] = useState({})

    const submitHandler = (e) => {
    e.preventDefault()

  const task = {
    taskTitle,
    taskDescription,
    taskDate,
    category,
    active: false,
    newTask: true,
    failed: false,
    completed: false
  }

  const updatedData = userData.map((employee) => {

    if (assignTo === employee.firstName) {

      return {
        ...employee,

        tasks: [...employee.tasks, task],

        taskNumbers: {
          ...employee.taskNumbers,
          newTask: employee.taskNumbers.newTask + 1
        }
      }
    }

    return employee
  })

  setUserData(updatedData)

  localStorage.setItem('employees', JSON.stringify(updatedData))

  setTaskTitle('')
  setCategory('')
  setAssignTo('')
  setTaskDate('')
  setTaskDescription('')
}
  return (
      
        <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>
            <form onSubmit={(e)=>{
                submitHandler(e)
            }} 
            className='flex flex-wrap w-full items-start justify-between'>

                <div className='w-1/2'>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Task Title</h3>
                        <input
                        value={taskTitle}
                        onChange={(e)=>{
                            setTaskTitle(e.target.value)
                        }}
                        className='h-10 text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type='text' placeholder='Make a UI Design'/>

                    </div>

                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Date</h3>
                        <input
                         value={taskDate}
                        onChange={(e)=>{
                            setTaskDate(e.target.value)
                        }}
                        className='h-10text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type='date' />

                    </div>

                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Assign To</h3>
                        <input 
                         value={assignTo}
                        onChange={(e)=>{
                            setAssignTo(e.target.value)
                        }}
                        className='h-10 text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type='text' placeholder='Employee name'/>

                    </div>

                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Category</h3>
                        <input
                         value={category}
                        onChange={(e)=>{
                            setCategory(e.target.value)
                        }}
                        className='h-10 text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type='text' placeholder='Design,'/>

                    </div>
                </div>

<div className='w-2/5 flex flex-col item-start'>
    <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
    <textarea
     value={taskDescription}
         onChange={(e)=>{
        setTaskDescription(e.target.value)
      }}
    className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' placeholder='Enter task description' name='' id=''></textarea>
    <button className='w-full h-13 mt-4 text-sm rounded px-5 bg-emerald-500 hover:bg-emerald-600'>Create Task</button>

</div>

            </form>
        </div>
           
    
  )
}

export default CreateTask