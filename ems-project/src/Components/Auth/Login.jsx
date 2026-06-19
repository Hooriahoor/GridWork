import React from 'react'
import { useState } from 'react'

const Login = ({ handleLogin }) => {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const submitHandler = (e) => {
    e.preventDefault()

    handleLogin(email, password)

    setEmail("")
    setPassword("")
  }

  return (
    <div className='flex h-screen w-screen items-center justify-center'>

      <div className='border-2 p-20 border-emerald-600 rounded-xl'>

        <form
          onSubmit={submitHandler}
          className='flex flex-col items-center justify-center'
        >

          <input
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
            }}
            required
            className='border-2 outline-none bg-transparent mt-4 border-emerald-500 text-black py-3 px-5 text-xl rounded-full placeholder:text-gray-400'
            type="email"
            placeholder="Enter your email"
          />

          <input
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
            }}
            required
            className='border-2 outline-none bg-transparent mt-4 border-emerald-500 text-black py-3 px-5 text-xl rounded-full placeholder:text-gray-400'
            type="password"
            placeholder="Enter your password"
          />

          <button className='mt-5 bg-emerald-500 text-black py-3 px-5 text-xl rounded-full'>
            Log in
          </button>

        </form>

      </div>

    </div>
  )
}

export default Login


