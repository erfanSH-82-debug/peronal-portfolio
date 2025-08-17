import React from 'react'

export default function HeadDesc() {
    return (
        <section className='grid grid-cols-1 lg:grid-cols-2'>
            <div className='md:flex md:justify-center lg:inline-block'>
                <img src="./img/header.png" alt="header" className='md:w-[80%] lg:w-[100%]' />
            </div>
            <div className='py-[5rem] text-end'>
                <h4 className='text-[#ccc] mb-4'>CREATE YOUR SITE LIKE A PRO</h4>
                <h1 className='text-white text-[3rem] mb-4' style={{ fontFamily: "poppins-bold" }}>Hi, I'm <span className='title text-[#18181b]'>Erfan</span>, Web Developer</h1>
                <p className='text-[#ccc] mb-8'> Lorem ipsum, dolor sit amet consectetur adipisicing elit. Repellendus rem eos aliquid quo rerum temporibus ipsum distinctio numquam ut omnis placeat, nam sint atque quos dolorem laborum? Rerum, esse dolorem. </p>
                <button className='bg-[#1d4ed8] py-4 px-8 rounded-md text-white hover:bg-[#1e40af] duration-300'>Get Started</button>
            </div>
        </section>
    )
}
