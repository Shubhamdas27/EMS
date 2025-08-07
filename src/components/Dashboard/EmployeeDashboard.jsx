import React, { useContext, useEffect, useState } from 'react'
import Header from '../other/Headers'
import TaskListNumbers from '../other/TaskListNumbers'
import TaskList from '../TaskList/TaskList'
import { AuthContext } from '../../context/AuthProvider'

const EmployeeDashboard = (props) => {
  const [userData] = useContext(AuthContext)
  const [currentUserData, setCurrentUserData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadUserData = () => {
      // Try props data first
      if (props.data) {
        setCurrentUserData(props.data)
        setIsLoading(false)
        return
      }

      // Try localStorage + context as fallback
      if (userData && userData.length > 0) {
        const loggedInUser = localStorage.getItem('loggedInUser')
        if (loggedInUser) {
          try {
            const userInfo = JSON.parse(loggedInUser)
            if (userInfo.data && userInfo.data.email) {
              const employee = userData.find(emp => emp.email === userInfo.data.email)
              if (employee) {
                setCurrentUserData(employee)
                setIsLoading(false)
                return
              }
            }
          } catch (error) {
            console.error('Error parsing localStorage:', error)
          }
        }
      }

      // If userData context is loaded but no employee found, stop loading with error
      if (userData && userData.length > 0) {
        setIsLoading(false)
      }
    }

    loadUserData()
  }, [props.data, userData])

  if (isLoading) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 flex items-center justify-center'>
        <div className='bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8 text-center'>
          <div className='animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4'></div>
          <p className='text-gray-300 text-lg'>Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  if (!currentUserData) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 flex items-center justify-center'>
        <div className='bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8 text-center'>
          <p className='text-red-400 text-lg mb-4'>Unable to load user data</p>
          <button 
            onClick={() => {
              localStorage.removeItem('loggedInUser')
              props.changeUser(null)
            }}
            className='bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg transition-colors'
          >
            Logout and Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 p-4 md:p-8 relative overflow-hidden'>
        {/* Floating Background Elements */}
        <div className='absolute inset-0 overflow-hidden pointer-events-none'>
            <div className='absolute top-20 left-10 w-32 h-32 bg-blue-500/10 rounded-full animate-float'></div>
            <div className='absolute top-40 right-20 w-24 h-24 bg-purple-500/10 rounded-full animate-float' style={{animationDelay: '1s'}}></div>
            <div className='absolute bottom-20 left-1/4 w-40 h-40 bg-green-500/10 rounded-full animate-float' style={{animationDelay: '2s'}}></div>
            <div className='absolute bottom-40 right-1/3 w-28 h-28 bg-pink-500/10 rounded-full animate-float' style={{animationDelay: '3s'}}></div>
        </div>
        
        <div className='max-w-7xl mx-auto space-y-6 relative z-10'>
            <Header changeUser={props.changeUser} data={currentUserData}/>
            <TaskListNumbers data={currentUserData} />
            <TaskList data={currentUserData} />
        </div>
    </div>
  )
}

export default EmployeeDashboard