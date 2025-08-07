import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({ data }) => {
    return (
        <div className='w-full'>
            <div className='flex items-center justify-between mb-6'>
                <h2 className='text-2xl font-bold text-white'>Your Tasks</h2>
                <div className='flex items-center gap-2 text-gray-400'>
                    <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2'></path>
                    </svg>
                    <span>{data.tasks ? data.tasks.length : 0} Total Tasks</span>
                </div>
            </div>
            
            <div id='tasklist' className='overflow-x-auto pb-6 min-h-[400px]'>
                <div className='flex gap-6 min-w-max px-2 md:px-0'>
                    {data.tasks && data.tasks.length > 0 ? (
                        data.tasks.map((elem, idx) => {
                            if (elem.active) {
                                return <AcceptTask key={idx} data={elem} />
                            }
                            if (elem.newTask) {
                                return <NewTask key={idx} data={elem} />
                            }
                            if (elem.completed) {
                                return <CompleteTask key={idx} data={elem} />
                            }
                            if (elem.failed) {
                                return <FailedTask key={idx} data={elem} />
                            }
                            return null
                        })
                    ) : (
                        <div className='w-full text-center py-16'>
                            <div className='bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-8'>
                                <svg className='w-16 h-16 text-gray-400 mx-auto mb-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1} d='M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2'></path>
                                </svg>
                                <h3 className='text-xl font-semibold text-gray-300 mb-2'>No Tasks Available</h3>
                                <p className='text-gray-400'>You don't have any tasks assigned yet.</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default TaskList