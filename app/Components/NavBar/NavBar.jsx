"use client";

import React, { useState } from 'react'
import NavBarList from '../NavBarList/NavBarList'
import ResNav from '../ResNav/ResNav';

export default function NavBar() {

  const [hamburgerEvent , setHamburgerEvent] = useState(false)
  const [hamburger1 , setHamburger1] = useState("")
  const [hamburger2 , setHamburger2] = useState("")
  const [hamburger3 , setHamburger3] = useState("")
  const [resNaveEvent , setResNaveEvent] = useState("scale-y-0")

  const navEvent = () => {
    setHamburgerEvent(!hamburgerEvent)
    if(hamburgerEvent){
      setHamburger1("rotate-[-135deg] translate-y-[10px]")
      setHamburger2("translate-x-[1000px]")
      setHamburger3("rotate-[135deg] -translate-y-[11px]")
      setResNaveEvent("scale-y-1")
    } else{
      setHamburger1("")
      setHamburger2("")
      setHamburger3("")
      setResNaveEvent("scale-y-0")
    }
  }

  return (
    <nav className='flex py-[2rem] relative'>
      <div className='lg:hidden flex flex-col justify-center cursor-pointer ' onClick={navEvent}>
        <div className={`h-[0.15rem] bg-white w-[40px] mb-2 duration-500 ${hamburger1}`}></div>
        <div className={`h-[0.15rem] bg-white w-[40px] mb-2 duration-300 ${hamburger2}`}></div>
        <div className={`h-[0.15rem] bg-white w-[40px] duration-500 ${hamburger3}`}></div>
      </div>
      <ResNav resNaveEvent={resNaveEvent}/>
      <div className='w-[50%] lg:w-[15%] flex items-center justify-start'>
        <a className='hidden lg:inline-block bg-[#1d4ed8] py-4 px-8 rounded-lg text-white cursor-pointer hover:bg-[#1e40af] duration-[0.15s] ease-linear'>Hire Me</a>
      </div>
      <div className='hidden navbar lg:flex items-center justify-center w-[70%]'>
        <NavBarList />
      </div>
      <div className='w-[50%] lg:w-[15%] justify-end flex'>
        <img className='w-16' src='./img/logo.png' alt="logo" />
      </div>
    </nav>
  )
}
