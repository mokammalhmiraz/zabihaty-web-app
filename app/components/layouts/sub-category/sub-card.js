import React from 'react'
import PortionHead from '@/app/components/headers/portion-head'
import Flex from '@/app/components/common/flex'
import Link from 'next/link'
const SubCard = ({href,src,alt,text}) => {
  return (
    <>
    <Link href={href}>
    <Flex className=" flex-col w-full justify-center items-center bg-ash rounded-2xl  overflow-hidden">
        <img className='object-contain' src={src} alt={alt} style={{ width: '200px', height: '200px' }}/>
        <PortionHead text={text} className="text-base text-dark-green font-semibold py-2" />
    </Flex>
    </Link>  
    </>
  )
}

export default SubCard