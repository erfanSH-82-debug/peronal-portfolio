import React from 'react'
import { IconCircleCheck } from "@tabler/icons-react"

export default function PlansCard() {
  return (
    <>
      <div className='text-white border-[2px] border-transparent duration-300 py-12 px-8 bg-[#27272a] rounded-2xl hover:bg-[#323232] hover:border-white' >
        <h4 className='text-xl mb-4 font-bold'>Basic Plan</h4>
        <h3 className='text-[2rem] font-bold pb-4'>0$</h3>
        <span className='overflow-hidden w-full inline-block'>--------------------------------</span>
        <div className='mt-4'>
          <p className='flex items-center mb-3'>
            <IconCircleCheck width={19} height={19} className='mr-2 text-[#ccc]'/>
            Smart coding plan 
          </p>
          <p className='flex items-center mb-3'>
            <IconCircleCheck width={19} height={19} className='mr-2 text-[#ccc]'/>
            At home workouts  
          </p>
        </div>
        <button className='mt-40 w-full py-4 px-8 border-[2px] border-[white] rounded-md duration-300 hover:bg-[#1e40af] hover:border-[#1e40af]'>Join Now</button>
      </div>
      <div className='text-white border-[2px] border-transparent duration-300 py-12 px-8 bg-[#27272a] rounded-2xl hover:bg-[#323232] hover:border-white' >
        <h4 className='text-xl mb-4 font-bold'>Gold Plan</h4>
        <h3 className='text-[2rem] font-bold pb-4'>10$</h3>
        <span className='overflow-hidden w-full inline-block'>--------------------------------</span>
        <div className='mt-4 '>
          <p className='flex items-center mb-3'>
            <IconCircleCheck width={19} height={19} className='mr-2 text-[#ccc]'/>
            Pro codes  
          </p>
          <p className='flex items-center mb-3'>
            <IconCircleCheck width={19} height={19} className='mr-2 text-[#ccc]'/>
            Smart coding plan 
          </p>
          <p className='flex items-center mb-3'>
            <IconCircleCheck width={19} height={19} className='mr-2 text-[#ccc]'/>
            At home workouts  
          </p>
        </div>
        <button className='mt-[7.75rem] w-full py-4 px-8 border-[2px] border-[white] rounded-md duration-300 hover:bg-[#1e40af] hover:border-[#1e40af]'>Join Now</button>
      </div>
      <div className='text-white border-[2px] border-transparent duration-300 py-12 px-8 bg-[#27272a] rounded-2xl hover:bg-[#323232] hover:border-white' >
        <h4 className='text-xl mb-4 font-bold'>Gold Plan</h4>
        <h3 className='text-[2rem] font-bold pb-4'>10$</h3>
        <span className='overflow-hidden w-full inline-block'>--------------------------------</span>
        <div className='mt-4 '>
          <p className='flex items-center mb-3'>
            <IconCircleCheck width={19} height={19} className='mr-2 text-[#ccc]'/>
            Elite Classes & Courses   
          </p>
          <p className='flex items-center mb-3'>
            <IconCircleCheck width={19} height={19} className='mr-2 text-[#ccc]'/>
            Pro codes  
          </p>
          <p className='flex items-center mb-3'>
            <IconCircleCheck width={19} height={19} className='mr-2 text-[#ccc]'/>
            Personal Coaching 
          </p>
          <p className='flex items-center mb-3'>
            <IconCircleCheck width={19} height={19} className='mr-2 text-[#ccc]'/>
            Smart coding plan 
          </p>
          <p className='flex items-center mb-3'>
            <IconCircleCheck width={19} height={19} className='mr-2 text-[#ccc]'/>
            At home workouts  
          </p>
        </div>
        <button className='mt-[3.23rem] w-full py-4 px-8 border-[2px] border-[white] rounded-md duration-300 hover:bg-[#1e40af] hover:border-[#1e40af]'>Join Now</button>
      </div>
    </>
  )
}