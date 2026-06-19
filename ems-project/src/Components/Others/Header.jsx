// // Header.jsx

// import React from 'react'
// import { useState } from 'react'
// import { setLocalStorage } from '../../Utils/localStorage'

// const Header = (props) => {
 

//   const logOutUser = () =>{
//     localStorage.setItem('loggedInUser','' )
//     props.changeUser('')
//     // window.location.reload()
//   }  
//   return (
//     <div className='flex items-center justify-between'>

//       <h1 className='text-2xl font-medium'>
//         Hello <br />

//         <span className='text-2xl font-semibold'>
//           username 👋
//         </span>

//       </h1>

//       <button onClick={logOutUser} className='bg-red-600 text-lg font-medium text-white px-5 py-2 rounded'>
//         Log Out
//       </button>

//     </div>
//   )
// }

// export default Header

// Header.jsx

import React from 'react'

const Header = ({ data, changeUser }) => {

  const logOutUser = () => {
    localStorage.removeItem('loggedInUser')
    changeUser('')
  }

  return (
    <div className='flex items-center justify-between'>

      <h1 className='text-2xl font-medium'>
        Hey, <br />

        <span className='text-3xl font-semibold text-emerald-400'>
          {data ? data.firstName : 'Admin'} 👋
        </span>

      </h1>

      <button
        onClick={logOutUser}
        className='bg-red-600 text-lg font-medium text-white px-5 py-2 rounded'
      >
        Log Out
      </button>

    </div>
  )
}

export default Header