import React from 'react'
import Box from '../Box/Box'
import FooterDesc from '../FooterDesc/FooterDesc'

export default function Footer() {
  return (
    <section className='w-full bg-[#18181b]'>
      <Box childContainer="max-w-[80%] mx-auto py-20">
        <FooterDesc />
      </Box>
      <div className='w-full text-center text-white pb-10'>
        <p className='text-sm lg:text-base'>Copyright &copy; 2023 AsmrProg Channel. All Rights Reserved. </p>
      </div>
    </section>
  )
}
