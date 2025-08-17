import React from 'react'
import NavBar from '../NavBar/NavBar'
import Box from '../Box/Box'
import "./style.css"
import HeadDesc from '../HeadDesc/HeadDesc'

export default function Head() {
  return (
    <section className='w-full background-image'>
      <Box childContainer="max-w-[80%] mx-auto">
        <NavBar />
        <HeadDesc />
      </Box>
    </section>
  )
}
