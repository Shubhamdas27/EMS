import React, { useState } from 'react'

const Login = ({handleLogin}) => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const submitHandler = (e)=>{
        e.preventDefault()
        handleLogin(email,password)
        setEmail("")
        setPassword("")
    }

    const fillAdminDemo = () => {
        setEmail('admin@me.com')
        setPassword('123')
    }

    const fillEmployeeDemo = () => {
        setEmail('e@e.com')
        setPassword('123')
    }

  return (
    <div className='min-h-screen w-full bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 flex items-center justify-center p-4'>
        <div className='w-full max-w-md'>
            <div className='bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8 shadow-2xl'>
                <div className='text-center mb-8'>
                    <h1 className='text-3xl font-bold bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent mb-2'>
                        Welcome Back
                    </h1>
                    <p className='text-gray-400'>Sign in to your Employee Management System</p>
                </div>
                
                <form 
                    onSubmit={(e)=>{
                        submitHandler(e)
                    }}
                    className='space-y-6'
                >
                    <div>
                        <label className='block text-sm font-medium text-gray-300 mb-2'>Email Address</label>
                        <input 
                            value={email}
                            onChange={(e)=>{
                                setEmail(e.target.value)
                            }}
                            required 
                            className='w-full bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200' 
                            type="email" 
                            placeholder='Enter your email address' 
                        />
                    </div>
                    
                    <div>
                        <label className='block text-sm font-medium text-gray-300 mb-2'>Password</label>
                        <input
                            value={password}
                            onChange={(e)=>{
                                setPassword(e.target.value)
                            }}
                            required 
                            className='w-full bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200' 
                            type="password" 
                            placeholder='Enter your password' 
                        />
                    </div>
                    
                    <button className='w-full bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-emerald-500/25 flex items-center justify-center gap-2'>
                        <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1'></path>
                        </svg>
                        Sign In
                    </button>
                </form>
                
                <div className='mt-6'>
                    <div className='text-center mb-4'>
                        <p className='text-sm text-gray-400'>Quick Demo Access</p>
                    </div>
                    <div className='flex gap-3'>
                        <button 
                            onClick={fillAdminDemo}
                            className='flex-1 bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-semibold py-2.5 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25 flex items-center justify-center gap-2 text-sm'
                        >
                            <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'></path>
                            </svg>
                            Demo Admin
                        </button>
                        <button 
                            onClick={fillEmployeeDemo}
                            className='flex-1 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold py-2.5 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-orange-500/25 flex items-center justify-center gap-2 text-sm'
                        >
                            <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'></path>
                            </svg>
                            Demo Employee
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Login