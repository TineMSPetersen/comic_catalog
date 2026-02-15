import { useState } from "react"

const Login = () => {
  const [ state, setState ] = useState('Register');

  return (
    <div className='min-h-screen flex items-center justify-center w-full'>
      <div className='bg-white shadow-md rounded-lg px-8 py-6 max-w-md'>
        <h1 className='text-2xl font-bold mb-4'>{state}</h1>
        { state === "Register" ? 
        <form>
          <div className='mb-3 min-w-72'>
            <p className='text-sm font-medium text-gray-700 mb-2'>Username</p>
            <input className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none' type="text" placeholder='Pick a username' required />
          </div>
          <div className='mb-3 min-w-72'>
            <p className='text-sm font-medium text-gray-700 mb-2'>Email address</p>
            <input className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none' type="email" placeholder='Your email address' required />
          </div>
          <div className='mb-3 min-w-72'>
            <p className='text-sm font-medium text-gray-700 mb-2'>Set Password</p>
            <input className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none' type="password" placeholder='Your password' required />
          </div>
          <button className='mt-2 w-full py-2 px-4 rounded-md text-white bg-black cursor-pointer' type='submit'>{state}</button>
          <p onClick={() => setState('Login')} className="underline text-gray-500 cursor-pointer">Already have an account? Login here</p>
        </form>
        :
        <form>
          <div className='mb-3 min-w-72'>
            <p className='text-sm font-medium text-gray-700 mb-2'>Username or Email</p>
            <input className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none' type="text" placeholder='Username or Email address' required />
          </div>
          <div className='mb-3 min-w-72'>
            <p className='text-sm font-medium text-gray-700 mb-2'>Password</p>
            <input className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none' type="password" placeholder='Your password' required />
          </div>
          <button className='mt-2 w-full py-2 px-4 rounded-md text-white bg-black cursor-pointer' type='submit'>{state}</button>
          <p onClick={() => setState('Register')} className="underline text-gray-500 cursor-pointer">Don't have an account? Create one</p>
        </form>
        }
      </div>
    </div>
  )
}

export default Login