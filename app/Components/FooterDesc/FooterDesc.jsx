import React from 'react'
import { IconBrandYoutube, IconBrandInstagram, IconBrandTwitter } from "@tabler/icons-react"

export default function FooterDesc() {
    return (
        <div dir='ltr' className='grid grid-cols-2 lg:grid-cols-9 text-white'>
            <div className='lg:col-span-3 text-start mb-14'>
                <img className='mb-8 me-auto' src="./img/logo.png" alt="" />
                <p className='text-[#ccc] mb-8'>Lorem ipsum dolor sit amet consectetur adipisicing elit. </p>
                <div className='flex'>
                    <a href="#" className='border border-[#ccc] rounded-full w-[42px] h-[42px] flex items-center justify-center mr-4 hover:bg-[#1d4ed8] hover:border-[#1d4ed8] duration-300'>
                        <IconBrandYoutube width={20} height={20} className='text-[#ccc] hover:text-white duration-300' />
                    </a>
                    <a href="#" className='border border-[#ccc] rounded-full w-[42px] h-[42px] flex items-center justify-center mr-4 hover:bg-[#1d4ed8] hover:border-[#1d4ed8] duration-300'>
                        <IconBrandInstagram width={20} height={20} className='text-[#ccc] hover:text-white duration-300' />
                    </a>
                    <a href="#" className='border border-[#ccc] rounded-full w-[42px] h-[42px] flex items-center justify-center hover:bg-[#1d4ed8] hover:border-[#1d4ed8] duration-300'>
                        <IconBrandTwitter width={20} height={20} className='text-[#ccc] hover:text-white duration-300' />
                    </a>
                </div>
            </div>
            <div className='lg:col-span-2 text-end mb-14 lg:text-center'>
                <h4 className='mb-8 text-[1.2rem] font-medium'>Company</h4>
                <ul>
                    <li className='mb-4 text-[#ccc]'>
                        <a className='hover:text-[#1d4ed8] duration-300' href="#">Business</a>
                    </li>
                    <li className='mb-4 text-[#ccc]'>
                        <a className='hover:text-[#1d4ed8] duration-300' href="#">Partnership</a>
                    </li>
                    <li className='mb-4 text-[#ccc]'>
                        <a className='hover:text-[#1d4ed8] duration-300' href="#">Network</a>
                    </li>
                </ul>
            </div>
            <div className='lg:col-span-2 text-start lg:text-center'>
                <h4 className='mb-8 text-[1.2rem] font-medium'>About Us</h4>
                <ul>
                    <li className='mb-4 text-[#ccc]' >
                        <a className='hover:text-[#1d4ed8] duration-300' href="#">Blogs</a>
                    </li>
                    <li className='mb-4 text-[#ccc]' >
                        <a className='hover:text-[#1d4ed8] duration-300' href="#">Channels</a>
                    </li>
                    <li className='mb-4 text-[#ccc]' >
                        <a className='hover:text-[#1d4ed8] duration-300' href="#">Sponsors</a>
                    </li>
                </ul>
            </div>
            <div className='lg:col-span-2 text-end'>
                <h4 className='mb-8 text-[1.2rem] font-medium'>Contact</h4>
                <ul>
                    <li className='mb-4 text-[#ccc]'>
                        <a className='hover:text-[#1d4ed8] duration-300' href="#">Contact Us</a>
                    </li>
                    <li className='mb-4 text-[#ccc]'>
                        <a className='hover:text-[#1d4ed8] duration-300' href="#">Privacy Policy</a>
                    </li>
                    <li className='mb-4 text-[#ccc]'>
                        <a className='hover:text-[#1d4ed8] duration-300' href="#">Terms & Conditions</a>
                    </li>
                </ul>
            </div>
        </div>
    )
}
