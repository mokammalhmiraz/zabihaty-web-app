"use client"
import React from 'react'
import Flex from '@/app/components/common/flex'


const eventcategory = ({src,name,alt,onClick}) => {
  return (
    <Flex className='flex-col items-center bg-light-ash rounded-3xl shadow-md'>
        <div className='rounded-3xl w-full overflow-hidden' onClick={onClick}>
            <img src={src} alt={alt} className='w-full' style={{ height: '150px' }}/>
        </div>
        <p className='py-4 text-center'>{name}</p>
    </Flex>
  )
}

export default eventcategory