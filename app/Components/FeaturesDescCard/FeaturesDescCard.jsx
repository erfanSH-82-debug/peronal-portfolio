import React from 'react'
import { IconCurrencyDollar, IconBug, IconHistory, IconHeartHandshake , IconArrowRight } from "@tabler/icons-react"

export default function FeaturesDescCard() {

    const FeaturesCard = [
        {
            id: "1",
            icon: <IconCurrencyDollar/>,
            title: "Free Tutorials",
            body: `My tutorials in my channel "AsmrProg" are free and you don't need to pay anything.`,
            join: "Join Now"
        },
        {
            id: "2",
            icon: <IconBug/>,
            title: "Fix Your Bugs",
            body: ` You have any problem in your codes? Tell me, i will help you fix it. `,
            join: "Join Now"
        },
        {
            id: "3",
            icon: <IconHistory/>,
            title: "On Time Videos",
            body: ` We have video each 4 days, So check channel every 4 days to watch it! `,
            join: "Join Now"
        },
        {
            id: "4",
            icon: <IconHeartHandshake/>,
            title: "Cooperation",
            body: ` You want we worrk together? Write email to us, we will read it. `,
            join: "Join Now"
        },
    ]

    return (
        <>
            {
                FeaturesCard && FeaturesCard.map((item) => (
                    <div key={item.id} className='text-white p-4 bg-[#27272a] border-[2px] border-transparent rounded-2xl hover:bg-[#323232] hover:border-[#fff] duration-300'>
                        <span className='w-[46px] h-[46px] bg-[#1e40af] flex justify-center items-center rounded-md mb-4'>{item.icon}</span>
                        <h4 className='text-[1.2rem] mb-2' style={{fontFamily : "poppins-bold"}}>{item.title}</h4>
                        <p className='text-[#ccc] mb-4'>{item.body}</p>
                        <a href="#" className='group w-max flex items-center cursor-pointer hover:text-[#1e40af] duration-300'>
                            {item.join}
                            <IconArrowRight className='ml-1 group-hover:ml-2 duration-300' width={16} height={16}/>
                        </a>
                    </div>
                ))
            }
        </>
    )
}
