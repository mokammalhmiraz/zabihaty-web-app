"use client"
import React from 'react'
import Flex from '@/app/components/common/flex'
import SubHead from '@/app/components/headers/sub-head'
import Button from '@/app/components/common/button'
import { FaFileCircleCheck } from "react-icons/fa6";

const eventrequest = ({eventName,category,price,date}) => {
  return (
    <Flex className='items-center justify-between bg-light-ash p-4 rounded-3xl'>
        <div>
            <SubHead className='font-medium xl:text-20 lg:text-18 xs:text-15 text-dark-green'>{eventName}</SubHead>
            <p className='text-10 text-dark-green'>{category}</p>
            <SubHead className='font-medium xl:text-20 lg:text-18 xs:text-15 pt-5 text-dark-green'>Total price : $ <span>{price}</span></SubHead>
        </div>
        <div className='h-[100px]'>
            <Flex className='flex-col justify-between h-full'>
                <div>
                    <Button className='flex flex-row justify-center items-center bg-pale-yellow text-dark w-full'>
                        <FaFileCircleCheck/>
                        <span className='lg:pl-1 xs:p-0  xs:text-10'>Follow-up</span>
                    </Button>
                </div>
                <Button className='bg-white text-dark w-full xs:text-10'>
                    Date : <span>{date}</span>
                </Button>
            </Flex>
        </div>
    </Flex>
  )
}

export default eventrequest