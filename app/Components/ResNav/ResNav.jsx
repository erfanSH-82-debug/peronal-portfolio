import React from 'react'

export default function ResNav(props) {

    const {resNaveEvent} = props

  return (
    <div className={`res-nav duration-500 absolute text-white bg-[#2a2a2f] w-full top-28 py-4 px-6 rounded-2xl flex justify-between origin-top ${resNaveEvent}`}>
        <button className='bg-[#1d4ed8] py-4 px-8 rounded-lg text-white cursor-pointer hover:bg-[#1e40af] duration-[0.15s] ease-linear'>
            Hire Me
        </button>
        <ul dir='ltr'>
            <li className='mb-2'>
                <a href="">Home</a>
            </li>
            <li className='mb-2'>
                <a href="">About</a>
            </li>
            <li className='mb-2'>
                <a href="">Pricing</a>
            </li>
            <li className='mb-2'>
                <a href="">Features</a>
            </li>
        </ul>
    </div>
  )
}
