import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const NewTask = ({data}) => {
    const [userData, setUserData] = useContext(AuthContext)

    const acceptTask = () => {
        const updatedUserData = userData.map(user => {
            if (user.email === JSON.parse(localStorage.getItem('loggedInUser')).email) {
                const updatedTasks = user.tasks.map(task => {
                    if (task.taskTitle === data.taskTitle && task.taskDate === data.taskDate) {
                        return {
                            ...task,
                            active: true,
                            newTask: false,
                            completed: false,
                            failed: false
                        }
                    }
                    return task
                })
                
                const completedCount = updatedTasks.filter(task => task.completed).length
                const activeCount = updatedTasks.filter(task => task.active).length
                const newTaskCount = updatedTasks.filter(task => task.newTask).length
                const failedCount = updatedTasks.filter(task => task.failed).length

                return {
                    ...user,
                    tasks: updatedTasks,
                    taskCounts: {
                        active: activeCount,
                        newTask: newTaskCount,
                        completed: completedCount,
                        failed: failedCount
                    }
                }
            }
            return user
        })
        
        setUserData(updatedUserData)
        localStorage.setItem('employees', JSON.stringify(updatedUserData))
        
        // Update logged in user data
        const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'))
        const updatedLoggedInUser = updatedUserData.find(user => user.email === loggedInUser.email)
        localStorage.setItem('loggedInUser', JSON.stringify({...loggedInUser, data: updatedLoggedInUser}))
        
        // Show success notification
        alert('✅ Task accepted successfully!')
    }

    return (
        <div className='flex-shrink-0 h-[320px] w-[350px] p-6 bg-gradient-to-br from-blue-400 via-indigo-400 to-purple-500 rounded-3xl shadow-2xl border border-blue-200/40 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-3xl hover:rotate-1 relative overflow-hidden'>
            {/* New Task Pattern Background */}
            <div className='absolute inset-0 opacity-10'>
                <svg className='w-full h-full' fill='currentColor' viewBox='0 0 100 100'>
                    <defs>
                        <pattern id='plus-pattern' x='0' y='0' width='20' height='20' patternUnits='userSpaceOnUse'>
                            <path d='M10 5v10M5 10h10' stroke='white' strokeWidth='1'/>
                        </pattern>
                    </defs>
                    <rect width='100' height='100' fill='url(#plus-pattern)'/>
                </svg>
            </div>
            
            <div className='relative z-10'>
                <div className='flex justify-between items-center mb-4'>
                    <span className='bg-blue-600/90 text-white text-xs px-3 py-2 rounded-full font-bold shadow-lg backdrop-blur-sm border border-white/20 flex items-center gap-1'>
                        <svg className='w-3 h-3' fill='currentColor' viewBox='0 0 20 20'>
                            <path d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'></path>
                        </svg>
                        {data.category}
                    </span>
                    <span className='text-white/95 text-sm font-semibold bg-black/30 px-3 py-1.5 rounded-full backdrop-blur-sm'>
                        {data.taskDate}
                    </span>
                </div>
                
                <div className='mb-4'>
                    <div className='flex items-center gap-2 mb-2'>
                        <div className='w-2 h-2 bg-blue-300 rounded-full animate-pulse'></div>
                        <span className='text-blue-100 text-xs font-bold uppercase tracking-wide'>New Assignment</span>
                    </div>
                </div>
                
                <h2 className='text-white text-xl font-bold mb-3 leading-tight'>
                    {data.taskTitle}
                </h2>
                
                <p className='text-white/90 text-sm leading-relaxed mb-6 line-clamp-3'>
                    {data.taskDescription}
                </p>
                
                <button 
                    onClick={acceptTask}
                    className='w-full bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 hover:from-purple-600 hover:via-pink-600 hover:to-indigo-600 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-purple-500/40 flex items-center justify-center gap-3 group'
                >
                    <div className='w-6 h-6 bg-white/20 rounded-full flex items-center justify-center transition-transform group-hover:rotate-90'>
                        <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 4v16m8-8H4'></path>
                        </svg>
                    </div>
                    <span className='text-lg'>Accept Task</span>
                </button>
            </div>
        </div>
    )
}

export default NewTask