import React from 'react'
import PlansCard from '../PlansCard/PlansCard'

export default function PlansDesc() {
  return (
    <div>
        <h2 className='text-white text-4xl text-center mb-4' style={{fontFamily : "poppins-bold"}}>PROJECT PRICING PLANS</h2>
        <p className='max-w-xl text-center mx-auto text-[#ccc]'>Our pricing plans come with various membership tiers, each tailored to cater to different projects and class+ code types. </p>
        <div dir='ltr' className='grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16'>
            <PlansCard/>
        </div>
    </div>
  )
}
