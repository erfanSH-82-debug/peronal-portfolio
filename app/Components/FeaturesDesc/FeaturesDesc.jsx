import React from 'react'
import FeaturesDescCard from '../FeaturesDescCard/FeaturesDescCard'

export default function FeaturesDesc() {
    return (
        <div>
            <h2 className='text-white text-4xl text-center mb-4' style={{fontFamily : "poppins-bold"}}>OUR FEATURES</h2>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16' dir='ltr'>
                <FeaturesDescCard/>
            </div>
        </div>
    )
}
