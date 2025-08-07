import React from 'react'

const CompleteTask = ({data}) => {
  return (
    <div className='flex-shrink-0 h-[320px] w-[350px] p-6 bg-gradient-to-br from-green-400 via-emerald-400 to-teal-500 rounded-3xl shadow-2xl border border-green-200/40 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-3xl hover:rotate-1 relative overflow-hidden'>
        {/* Success Pattern Background */}
        <div className='absolute inset-0 opacity-10'>
            <svg className='w-full h-full' fill='currentColor' viewBox='0 0 100 100'>
                <defs>
                    <pattern id='check-pattern' x='0' y='0' width='20' height='20' patternUnits='userSpaceOnUse'>
                        <path d='M5 10l3 3 7-7' stroke='white' strokeWidth='1' fill='none'/>
                    </pattern>
                </defs>
                <rect width='100' height='100' fill='url(#check-pattern)'/>
            </svg>
        </div>
        
        <div className='relative z-10'>
            <div className='flex justify-between items-center mb-4'>
                <span className='bg-green-600/90 text-white text-xs px-3 py-2 rounded-full font-bold shadow-lg backdrop-blur-sm border border-white/20'>
                    {data.category}
                </span>
                <span className='text-white/95 text-sm font-semibold bg-black/30 px-3 py-1.5 rounded-full backdrop-blur-sm'>
                    {data.taskDate}
                </span>
            </div>
            
            <div className='mb-4'>
                <div className='flex items-center gap-2 mb-2'>
                    <div className='w-2 h-2 bg-green-300 rounded-full'></div>
                    <span className='text-green-100 text-xs font-bold uppercase tracking-wide'>Completed</span>
                </div>
            </div>
            
            <h2 className='text-white text-xl font-bold mb-3 leading-tight'>
                {data.taskTitle}
            </h2>
            
            <p className='text-white/90 text-sm leading-relaxed mb-6 line-clamp-3'>
                {data.taskDescription}
            </p>
            
            <div className='flex items-center justify-center mt-auto'>
                <div className='flex items-center gap-3 bg-green-600/80 text-white font-bold py-4 px-6 rounded-2xl shadow-xl backdrop-blur-sm border border-white/20 animate-pulse'>
                    <div className='w-8 h-8 bg-white/20 rounded-full flex items-center justify-center'>
                        <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={3} d='M5 13l4 4L19 7'></path>
                        </svg>
                    </div>
                    <span className='text-lg'>Task Completed!</span>
                </div>
            </div>
        </div>
    </div>
  )
}

export default CompleteTask