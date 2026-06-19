// const employees = [
//   {
//     id: 1,
//     firstName: "Ali",
//     email: "ali@example.com",
//     password: "123",
//     taskNumbers: {
//       active: 2,
//       newTask: 1,
//       completed: 1,
//       failed: 0
//     },
//     tasks: [
//   {
//     active:true,
//     newTask:false,
//     completed:false,
//     failed:false
//   },

//   {
//     active:false,
//     newTask:true,
//     completed:false,
//     failed:false
//   },

//   {
//     active:false,
//     newTask:false,
//     completed:true,
//     failed:false
//   }
// ]
//   },

//   {
//     id: 2,
//     firstName: "Maha",
//     email: "maha@example.com",
//     password: "123",
//     taskNumbers: {
//       active: 1,
//       newTask: 1,
//       completed: 1,
//       failed: 1
//     },
//     tasks: [
//   {
//     active:true,
//     newTask:false,
//     completed:false,
//     failed:false
//   },

//   {
//     active:false,
//     newTask:true,
//     completed:false,
//     failed:false
//   },

//   {
//     active:false,
//     newTask:false,
//     completed:true,
//     failed:false
//   }
// ]
//   },
//   {
//     id: 3,
//     firstName: "Sara",
//     email: "sara@example.com",
//     password: "123",
//     taskNumbers: {
//       active: 3,
//       newTask: 2,
//       completed: 1,
//       failed: 0
//     },
//     tasks: [
//   {
//     active:true,
//     newTask:false,
//     completed:false,
//     failed:false
//   },

//   {
//     active:false,
//     newTask:true,
//     completed:false,
//     failed:false
//   },

//   {
//     active:false,
//     newTask:false,
//     completed:false,
//     failed:true
//   }
// ]
//   },
//   {
//     id: 4,
//     firstName: "Zain",
//     email: "zain@example.com",
//     password: "123",
//     taskNumbers: {
//       active: 1,
//       newTask: 0,
//       completed: 4,
//       failed: 1
//     },
//     tasks: [
//   {
//     active:true,
//     newTask:false,
//     completed:false,
//     failed:false
//   },

//   {
//     active:false,
//     newTask:true,
//     completed:false,
//     failed:false
//   },

//   {
//     active:false,
//     newTask:false,
//     completed:true,
//     failed:false
//   }
// ]
//   },
//    {
//     id: 5,
//     firstName: "Dua",
//     email: "dua@example.com",
//     password: "123",
//     taskNumbers: {
//       active: 2,
//       newTask: 1,
//       completed: 2,
//       failed: 0
//     },
//     tasks: [
//   {
//     active:true,
//     newTask:false,
//     completed:false,
//     failed:false
//   },

//   {
//     active:false,
//     newTask:true,
//     completed:false,
//     failed:false
//   },

//   {
//     active:false,
//     newTask:false,
//     completed:true,
//     failed:false
//   }
// ]
//   }
// ]

// const admin = [
//   {
//     id: 101,
//     firstName: "Admin",
//     email: "admin@example.com",
//     password: "123"
//   }
// ]

// export const setLocalStorage = () => {
//   localStorage.setItem('employees', JSON.stringify(employees))
//   localStorage.setItem('admin', JSON.stringify(admin))
// }

// export const getLocalStorage = () => {
//   const employees = JSON.parse(localStorage.getItem('employees'))
//   const admin = JSON.parse(localStorage.getItem('admin'))

//   return { employees, admin }
// }

const employees = [
  {
    id: 1,
    firstName: "Ali",
    email: "ali@example.com",
    password: "123",

    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 0
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Build UI",
        taskDescription: "Create homepage UI design",
        taskDate: "23 May 2026",
        category: "Design"
      },

      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Fix Navbar",
        taskDescription: "Make navbar responsive",
        taskDate: "24 May 2026",
        category: "Frontend"
      },

      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Login Page",
        taskDescription: "Create login authentication page",
        taskDate: "25 May 2026",
        category: "React"
      }
    ]
  },

  {
    id: 2,
    firstName: "Maha",
    email: "maha@example.com",
    password: "123",

    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 0,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Dashboard Design",
        taskDescription: "Create admin dashboard",
        taskDate: "26 May 2026",
        category: "UI"
      },

      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Sidebar",
        taskDescription: "Build collapsible sidebar",
        taskDate: "27 May 2026",
        category: "Frontend"
      },

      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "API Integration",
        taskDescription: "Connect frontend with API",
        taskDate: "28 May 2026",
        category: "Backend"
      }
    ]
  },

  {
    id: 3,
    firstName: "Sara",
    email: "sara@example.com",
    password: "123",

    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 0,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Employee Panel",
        taskDescription: "Create employee dashboard",
        taskDate: "29 May 2026",
        category: "React"
      },

      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Task Card",
        taskDescription: "Design task card component",
        taskDate: "30 May 2026",
        category: "Design"
      },

      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Bug Fixing",
        taskDescription: "Resolve task rendering issue",
        taskDate: "31 May 2026",
        category: "Debugging"
      }
    ]
  },

  {
    id: 4,
    firstName: "Zain",
    email: "zain@example.com",
    password: "123",

    taskNumbers: {
      active: 1,
      newTask: 0,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Tailwind Setup",
        taskDescription: "Configure Tailwind CSS",
        taskDate: "1 June 2026",
        category: "CSS"
      },

      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Buttons UI",
        taskDescription: "Style all buttons",
        taskDate: "2 June 2026",
        category: "UI"
      },

      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Database Error",
        taskDescription: "Fix MongoDB connection",
        taskDate: "3 June 2026",
        category: "Backend"
      }
    ]
  },

  {
    id: 5,
    firstName: "Dua",
    email: "dua@example.com",
    password: "123",

    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 0
    },

    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Context API",
        taskDescription: "Manage global state",
        taskDate: "4 June 2026",
        category: "React"
      },

      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Responsive Design",
        taskDescription: "Make website mobile responsive",
        taskDate: "5 June 2026",
        category: "CSS"
      },

      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Task Manager",
        taskDescription: "Create task management UI",
        taskDate: "6 June 2026",
        category: "Frontend"
      }
    ]
  }
]

const admin = [
  {
    id: 101,
    firstName: "Admin",
    email: "admin@example.com",
    password: "123"
  }
]

export const setLocalStorage = () => {
  localStorage.setItem('employees', JSON.stringify(employees))
  localStorage.setItem('admin', JSON.stringify(admin))
}

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem('employees'))
  const admin = JSON.parse(localStorage.getItem('admin'))

  return { employees, admin }
}