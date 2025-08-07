import React, { useState } from 'react'
import { setLocalStorage } from '../../Utils/LocalStorage'

const Header = (props) => {

  const logOutUser = ()=>{
    localStorage.setItem('loggedInUser','')
    props.changeUser('')
    // window.location.reload()
  }

  
  return (
    <div className='flex items-end justify-between mb-8 bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 shadow-xl'>
        <div>
            <h1 className='text-2xl font-light text-gray-300'>Hello</h1>
            <h2 className='text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent'>
                {props.data ? props.data.firstName : 'User'} 👋
            </h2>
            <p className='text-gray-400 mt-2'>Welcome back to your workspace</p>
        </div>
        
        <button 
            onClick={logOutUser} 
            className='bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-red-500/25 flex items-center gap-2'
        >
            <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1'></path>
            </svg>
            Log Out
        </button>
    </div>
  )
}

export default Header