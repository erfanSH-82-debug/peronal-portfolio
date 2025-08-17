import React from 'react'
import Box from '../Box/Box'
import FeaturesDesc from '../FeaturesDesc/FeaturesDesc'

export default function Features() {
    return (
        <section className='w-full bg-[#18181b]'>
            <Box childContainer="max-w-[80%] mx-auto py-20">
                <FeaturesDesc/>
            </Box>
        </section>
    )
}
