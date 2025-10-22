import React from 'react'
import Badge from '@/app/components/common/badge'
import PortionHead from '@/app/components/headers/portion-head'
import Flex from '@/app/components/common/flex'
import Button from '@/app/components/common/button'
import { FaRegHeart } from "react-icons/fa";
import Image from 'next/image'
import ProductImage from '@/app/assets/recommended-products/product-image.png'
const Recomproduct = ({className,ProductHead,StoreHead}) => {
  return (
    <>
    <div className={`w-1/4 border border-solid border-1 border-maroon-red rounded-3xl ${className}`}>
        <div className='relative overflow-hidden group'>
            <Image src={ProductImage} alt="My Image" className='w-full' />
            <Flex className="absoulte">
                <Badge text="50% OFF" className="left-2.5 top-2.5"/>
                <div className='absolute bg-white h-10 w-10 top-0 right-0 rounded-full flex justify-center items-center top-2.5 right-2.5'>
                    <FaRegHeart className='relative text-maroon-red' />
                </div>
            </Flex>
        </div>
        <Flex className="justify-between flex-col m-2">
        <Flex className="justify-between px-6 pt-2"> 
            <Flex className="gap-y-1 flex-col">
                <PortionHead text={ProductHead}/>
                <PortionHead text={StoreHead} className="text-10 font-medium"/>
            </Flex>
            <Flex className="gap-y-1 flex-col">
                <p className='font-dm text-13 font-bold text-black-500 '>$55.00</p>
                <del><p className='font-dm text-11 font-medium text-black-500 '>$55.00</p></del>
            </Flex>
            
        </Flex>
        <Button text="Add to Cart" className="w-full" />
        </Flex>

    </div>
    </>
  )
}

export default Recomproduct