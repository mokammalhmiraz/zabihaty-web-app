import React from 'react'
import Flex from '@/app/components/common/flex'
import Button from '@/app/components/common/button'
import SubHead from '@/app/components/headers/sub-head'
import Input from '@/app/components/common/input'
import { IoIosClose } from "react-icons/io"

const transferbalance = ({onClose}) => {
  return (
    <>
        <div className='bg-white py-5 rounded-lg w-full'>
            <div className='px-5'>
                <IoIosClose onClick={onClose} size={30}/>
                <Flex className='justify-between w-full bg-light-green p-3 rounded-lg'>
                    <SubHead className='text-dark-green'>
                        My Wallet Balance
                    </SubHead>
                    <p className='text-dark-green'>$500</p>
                </Flex>
            </div>
            <div className='pt-3 px-5'>
                <div className='pb-3'>
                    <p>Enter zabihaty username</p>
                    <Input type='text' className=' w-full bg-white border border-darkash p-2 rounded-lg'/>
                </div>
                <div className='pb-3'>
                    <p>Enter Amount</p>
                    <Input type='number' className='appearance-none focus:outline-none [&::-webkit-inner-spin-button]:appearance-none 
                    [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance:textfield] w-full bg-white border border-darkash p-2 rounded-lg'/>
                </div>
            </div>
            <Flex className='justify-end items-center px-5'>
                <Button className='bg-dark-green text-white ml-3'>
                    Save Update
                </Button>
            </Flex>
        </div>
    </>
  )
}

export default transferbalance