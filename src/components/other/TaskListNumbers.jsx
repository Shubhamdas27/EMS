import React from 'react'

const TaskListNumbers = ({data}) => {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
        
        <div className='bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-6 shadow-xl border border-blue-400/30 backdrop-blur-sm hover:scale-105 transition-all duration-300'>
            <div className='flex items-center justify-between mb-2'>
                <div className='p-3 bg-blue-600 rounded-xl'>
                    <svg className='w-6 h-6 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 4v16m8-8H4'></path>
                    </svg>
                </div>
                <div className='w-3 h-3 bg-yellow-300 rounded-full animate-pulse'></div>
            </div>
            <h2 className='text-4xl font-bold text-white mb-1'>{data.taskCounts.newTask}</h2>
            <h3 className='text-blue-100 font-medium'>New Tasks</h3>
        </div>

        <div className='bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 shadow-xl border border-green-400/30 backdrop-blur-sm hover:scale-105 transition-all duration-300'>
            <div className='flex items-center justify-between mb-2'>
                <div className='p-3 bg-green-600 rounded-xl'>
                    <svg className='w-6 h-6 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7'></path>
                    </svg>
                </div>
                <div className='w-3 h-3 bg-green-300 rounded-full'></div>
            </div>
            <h2 className='text-4xl font-bold text-white mb-1'>{data.taskCounts.completed}</h2>
            <h3 className='text-green-100 font-medium'>Completed</h3>
        </div>

        <div className='bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-6 shadow-xl border border-amber-400/30 backdrop-blur-sm hover:scale-105 transition-all duration-300'>
            <div className='flex items-center justify-between mb-2'>
                <div className='p-3 bg-amber-600 rounded-xl'>
                    <svg className='w-6 h-6 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M13 10V3L4 14h7v7l9-11h-7z'></path>
                    </svg>
                </div>
                <div className='w-3 h-3 bg-amber-300 rounded-full animate-pulse'></div>
            </div>
            <h2 className='text-4xl font-bold text-white mb-1'>{data.taskCounts.active}</h2>
            <h3 className='text-amber-100 font-medium'>In Progress</h3>
        </div>

        <div className='bg-gradient-to-br from-red-500 to-rose-600 rounded-2xl p-6 shadow-xl border border-red-400/30 backdrop-blur-sm hover:scale-105 transition-all duration-300'>
            <div className='flex items-center justify-between mb-2'>
                <div className='p-3 bg-red-600 rounded-xl'>
                    <svg className='w-6 h-6 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12'></path>
                    </svg>
                </div>
                <div className='w-3 h-3 bg-red-300 rounded-full'></div>
            </div>
            <h2 className='text-4xl font-bold text-white mb-1'>{data.taskCounts.failed}</h2>
            <h3 className='text-red-100 font-medium'>Failed</h3>
        </div>
    </div>
  )
}

export default TaskListNumbers