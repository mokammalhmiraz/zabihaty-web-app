import React from 'react'
import PortionHead from '@/app/components/headers/portion-head'
import Flex from '@/app/components/common/flex'
const SubCategoryCard = ({onClick,src,alt,text}) => {
  return (
    <>
    <Flex className="cursor-pointer flex-col w-full justify-center items-center bg-ash rounded-2xl overflow-hidden">
        <img onClick={onClick} className='object-contain xs:w-full' src={src} alt={alt} style={{ width: '200px', height: '200px' }}/>
        <PortionHead text={text} className="text-base text-dark-green font-semibold py-2" />
    </Flex>  
    </>
  )
}

export default SubCategoryCard