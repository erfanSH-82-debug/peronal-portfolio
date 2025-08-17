import React from 'react'
import Box from '../Box/Box'
import PlansDesc from '../PlansDesc/PlansDesc'
import "./style.css"

export default function Plans() {
  return (
    <section className='w-full background-image'>
        <Box childContainer="max-w-[80%] mx-auto py-20">
            <PlansDesc/>
        </Box>
    </section>
  )
}
