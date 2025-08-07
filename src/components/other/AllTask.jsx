import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {

   const [userData,setUserData] =  useContext(AuthContext)

   if (!userData) {
       return (
           <div className='bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 shadow-xl p-6 mt-8'>
               <div className='text-center py-8'>
                   <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto'></div>
                   <p className='text-gray-400 mt-4'>Loading employee data...</p>
               </div>
           </div>
       )
   }

   
  return (
    <div className='bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 shadow-xl p-6 mt-8'>
        <div className='mb-6'>
            <h2 className='text-2xl font-bold text-white mb-2'>Employee Tasks Overview</h2>
            <p className='text-gray-400'>Monitor all employee task statistics</p>
        </div>
        
        <div className='bg-gradient-to-r from-blue-500 to-purple-500 mb-4 py-4 px-6 flex justify-between rounded-xl shadow-lg'>
            <h2 className='text-lg font-semibold w-1/5 text-white'>Employee Name</h2>
            <h3 className='text-lg font-semibold w-1/5 text-white'>New Tasks</h3>
            <h5 className='text-lg font-semibold w-1/5 text-white'>In Progress</h5>
            <h5 className='text-lg font-semibold w-1/5 text-white'>Completed</h5>
            <h5 className='text-lg font-semibold w-1/5 text-white'>Failed</h5>
        </div>
        
        <div className='space-y-3'>
        {userData && userData.map(function(elem,idx){
            return <div key={idx} className='bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 transition-all duration-200 mb-3 py-4 px-6 flex justify-between rounded-xl shadow-md'>
                <h2 className='text-lg font-medium w-1/5 text-white flex items-center gap-2'>
                    <div className='w-8 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center text-sm font-bold'>
                        {elem.firstName.charAt(0)}
                    </div>
                    {elem.firstName}
                </h2>
                <h3 className='text-lg font-medium w-1/5 text-blue-400 flex items-center gap-1'>
                    <span className='w-3 h-3 bg-blue-400 rounded-full animate-pulse'></span>
                    {elem.taskCounts.newTask}
                </h3>
                <h5 className='text-lg font-medium w-1/5 text-amber-400 flex items-center gap-1'>
                    <span className='w-3 h-3 bg-amber-400 rounded-full'></span>
                    {elem.taskCounts.active}
                </h5>
                <h5 className='text-lg font-medium w-1/5 text-green-400 flex items-center gap-1'>
                    <span className='w-3 h-3 bg-green-400 rounded-full'></span>
                    {elem.taskCounts.completed}
                </h5>
                <h5 className='text-lg font-medium w-1/5 text-red-400 flex items-center gap-1'>
                    <span className='w-3 h-3 bg-red-400 rounded-full'></span>
                    {elem.taskCounts.failed}
                </h5>
            </div>
        })}
        </div>
    </div>
  )
}

export default AllTask