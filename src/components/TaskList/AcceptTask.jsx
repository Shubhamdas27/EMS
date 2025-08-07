import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AcceptTask = ({data}) => {
    const [userData, setUserData] = useContext(AuthContext)

    const markAsCompleted = () => {
        const updatedUserData = userData.map(user => {
            if (user.email === JSON.parse(localStorage.getItem('loggedInUser')).email) {
                const updatedTasks = user.tasks.map(task => {
                    if (task.taskTitle === data.taskTitle && task.taskDate === data.taskDate) {
                        return {
                            ...task,
                            active: false,
                            newTask: false,
                            completed: true,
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
        alert('🎉 Task completed successfully!')
    }

    const markAsFailed = () => {
        const updatedUserData = userData.map(user => {
            if (user.email === JSON.parse(localStorage.getItem('loggedInUser')).email) {
                const updatedTasks = user.tasks.map(task => {
                    if (task.taskTitle === data.taskTitle && task.taskDate === data.taskDate) {
                        return {
                            ...task,
                            active: false,
                            newTask: false,
                            completed: false,
                            failed: true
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
        
        // Show notification
        alert('❌ Task marked as failed!')
    }

    return (
        <div className='relative flex-shrink-0 h-[320px] w-[350px] p-6 bg-gradient-to-br from-amber-400 via-orange-400 to-red-400 rounded-3xl shadow-2xl border border-orange-200/40 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-3xl hover:rotate-1 overflow-hidden group/card'>
            {/* Background Pattern */}
            <div className='absolute inset-0 opacity-10'>
                <div className='absolute top-4 left-4 w-8 h-8 border-2 border-white rounded-full animate-float'></div>
                <div className='absolute top-16 right-8 w-4 h-4 bg-white/20 rounded-full animate-bounce delay-100'></div>
                <div className='absolute bottom-20 left-8 w-6 h-6 border border-white rotate-45 animate-float delay-200'></div>
                <div className='absolute bottom-8 right-12 w-3 h-3 bg-white/30 rounded-full animate-pulse'></div>
            </div>
            
            <div className='relative z-10'>
                <div className='flex justify-between items-center mb-4'>
                    <span className='bg-orange-600/90 text-white text-xs px-3 py-2 rounded-full font-bold shadow-lg backdrop-blur-sm border border-white/20 animate-shimmer'>
                        {data.category}
                    </span>
                    <span className='text-white/95 text-sm font-semibold bg-black/30 px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/10'>
                        {data.taskDate}
                    </span>
                </div>
                
                <div className='mb-4'>
                    <div className='flex items-center gap-2 mb-2'>
                        <div className='w-2 h-2 bg-yellow-300 rounded-full animate-pulse shadow-lg shadow-yellow-300/50'></div>
                        <span className='text-yellow-100 text-xs font-bold uppercase tracking-wide'>Active Task</span>
                        <div className='flex-1 h-px bg-gradient-to-r from-yellow-300/50 to-transparent'></div>
                    </div>
                </div>
                
                <h2 className='text-white text-xl font-bold mb-3 leading-tight drop-shadow-lg group-hover/card:text-yellow-100 transition-colors duration-300'>
                    {data.taskTitle}
                </h2>
                
                <p className='text-white/90 text-sm leading-relaxed mb-6 line-clamp-3 drop-shadow-sm'>
                    {data.taskDescription}
                </p>
                
                <div className='flex gap-3 mt-auto'>
                    <button 
                        onClick={markAsCompleted}
                        className='flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-3 px-4 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-green-500/40 flex items-center justify-center gap-2 group relative overflow-hidden'
                    >
                        <div className='absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700'></div>
                        <svg className='w-5 h-5 transition-transform group-hover:scale-110 relative z-10' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={3} d='M5 13l4 4L19 7'></path>
                        </svg>
                        <span className='relative z-10'>Complete</span>
                    </button>
                    <button 
                        onClick={markAsFailed}
                        className='flex-1 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white font-bold py-3 px-4 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-red-500/40 flex items-center justify-center gap-2 group relative overflow-hidden'
                    >
                        <div className='absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700'></div>
                        <svg className='w-5 h-5 transition-transform group-hover:scale-110 relative z-10' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={3} d='M6 18L18 6M6 6l12 12'></path>
                        </svg>
                        <span className='relative z-10'>Failed</span>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default AcceptTask