import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {

    const [userData, setUserData] = useContext(AuthContext)

    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [asignTo, setAsignTo] = useState('')
    const [category, setCategory] = useState('')

    const [newTask, setNewTask] = useState({})

    if (!userData) {
        return (
            <div className='bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 shadow-xl p-6 mt-8'>
                <div className='text-center py-8'>
                    <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto'></div>
                    <p className='text-gray-400 mt-4'>Loading...</p>
                </div>
            </div>
        )
    }

    const submitHandler = (e) => {
        e.preventDefault()

        const taskToAdd = { 
            taskTitle, 
            taskDescription, 
            taskDate, 
            category, 
            active: false, 
            newTask: true, 
            failed: false, 
            completed: false 
        }

        const updatedData = userData.map(function (elem) {
            if (asignTo === elem.firstName) {
                return {
                    ...elem,
                    tasks: [...elem.tasks, taskToAdd],
                    taskCounts: {
                        ...elem.taskCounts,
                        newTask: elem.taskCounts.newTask + 1
                    }
                }
            }
            return elem
        })
        
        setUserData(updatedData)
        localStorage.setItem('employees', JSON.stringify(updatedData))

        setTaskTitle('')
        setCategory('')
        setAsignTo('')
        setTaskDate('')
        setTaskDescription('')
        
        alert('Task created successfully!')
    }

    return (
        <div className='bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 shadow-xl p-6 mt-8'>
            <div className='mb-6'>
                <h2 className='text-2xl font-bold text-white mb-2'>Create New Task</h2>
                <p className='text-gray-400'>Assign tasks to your team members</p>
            </div>
            
            <form onSubmit={(e) => {
                submitHandler(e)
            }}
                className='grid grid-cols-1 lg:grid-cols-2 gap-8'
            >
                <div className='space-y-6'>
                    <div>
                        <label className='block text-sm font-medium text-gray-300 mb-2'>Task Title</label>
                        <input
                            value={taskTitle}
                            onChange={(e) => {
                                setTaskTitle(e.target.value)
                            }}
                            className='w-full bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200' 
                            type="text" 
                            placeholder='Make a UI design'
                            required
                        />
                    </div>
                    
                    <div>
                        <label className='block text-sm font-medium text-gray-300 mb-2'>Due Date</label>
                        <input
                            value={taskDate}
                            onChange={(e) => {
                                setTaskDate(e.target.value)
                            }}
                            className='w-full bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200' 
                            type="date"
                            required
                        />
                    </div>
                    
                    <div>
                        <label className='block text-sm font-medium text-gray-300 mb-2'>Assign To</label>
                        <input
                            value={asignTo}
                            onChange={(e) => {
                                setAsignTo(e.target.value)
                            }}
                            className='w-full bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200' 
                            type="text" 
                            placeholder='Employee name'
                            required
                        />
                    </div>
                    
                    <div>
                        <label className='block text-sm font-medium text-gray-300 mb-2'>Category</label>
                        <input
                            value={category}
                            onChange={(e) => {
                                setCategory(e.target.value)
                            }}
                            className='w-full bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200' 
                            type="text" 
                            placeholder='Design, Development, etc'
                            required
                        />
                    </div>
                </div>

                <div className='space-y-6'>
                    <div>
                        <label className='block text-sm font-medium text-gray-300 mb-2'>Task Description</label>
                        <textarea 
                            value={taskDescription}
                            onChange={(e) => {
                                setTaskDescription(e.target.value)
                            }} 
                            className='w-full h-40 bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none' 
                            placeholder='Describe the task in detail...'
                            required
                        ></textarea>
                    </div>
                    
                    <button className='w-full bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-emerald-500/25 flex items-center justify-center gap-2'>
                        <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 4v16m8-8H4'></path>
                        </svg>
                        Create Task
                    </button>
                </div>
            </form>
        </div>
    )
}

export default CreateTask