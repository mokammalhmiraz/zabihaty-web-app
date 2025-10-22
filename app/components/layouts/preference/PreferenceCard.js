"use client"
import React from 'react'
import PortionHead from '@/app/components/headers/portion-head'
import Flex from '@/app/components/common/flex'
const PreferenceCard = ({className,children,text1,text2,src}) => {
  return (
    <>
    <Flex className="flex-col bg-white padding pb-2 rounded-lg shadow-lg">
        <div className='padding rounded-lg mb-2' >
            <img src={src} alt="Sheep Image" className='w-full'/>
        </div>
        <div className='pl-2'>
          <PortionHead text={text1} className="text-10 font-500" />
          <p className='text-darkash text-7'>{text2}</p>
        </div>
    </Flex>
    </>
  )
}

export default PreferenceCard