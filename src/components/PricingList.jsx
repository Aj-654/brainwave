import React from 'react'
import { pricing } from '../constants'
import Button from './Button'
import { check } from '../assets'

const PricingList = () => {
  return (
    <div className='flex gap-[1rem] max-lg:flex-wrap shadow-n-4'>
        {pricing.map((item, id) => (
           <div id={item.id} className='border border-n-6 flex flex-col w-[19rem] max-lg:w-full h-full px-6 bg-n-8 rounded-[2rem] lg:w-auto even:pt-12 even:pb-14 odd:py-8 odd:my-4'>
            <h4 className={`h4 mb-4 ${item.id=='1'? ' text-purple-500' : item.id=='0' ? ' text-orange-300' : ' text-red-400'}`}>{item.title}</h4>
            <p className='body-2 min-h-[4rem] mb-3 text-n-1/50'>{item.description}</p>
            <div className='flex items-center h-[5.5rem] mb-6'>
            {item.price && (
                <>
                    <div className='h3'>$</div>
                    <div className='text-[6.6rem] leading-none font-bold'>{item.price}</div>
                </>
            )}
           </div> 
           <Button className='w-full mb-6' href={item.price ? '/pricing' : 'mailto:ajinkya0654@gmail.com'} white={!item.price}>
            {item.price ? 'Get Started' : 'Contact us'}
           </Button>
           <ul>
            {item.features.map((feature, index) => (
                <li className='flex items-center py-5 border-t border-n-6'>
                    <img src={check} width={24} height={24}/>
                    <p className='ml-4'>{feature}</p>
                </li>
            ))}
           </ul>
           </div>
        ))}
    </div>
  )
}

export default PricingList