import React from 'react'
import SubHead from '@/app/components/headers/sub-head'
import Flex from '@/app/components/common/flex'
import Bar from '@/app/components/common/bar'
import Input from '@/app/components/common/input'
import Button from '@/app/components/common/button'
import { IoIosClose } from "react-icons/io"

const editprofile = ({onClose}) => {
  return (
    <>
        <div className='bg-white py-5 rounded-lg w-full'>
            <div className='px-5'>
                <IoIosClose onClick={onClose} size={30}/>
                <SubHead className='text-25 text-center'>
                    Edit Profile
                </SubHead>
            </div>
            <Bar className='w-full h-1 border-b border-darkash my-2'/>
            <div className='pt-3 px-5'>
                <div className='pb-3'>
                    <p>First Name</p>
                    <Input type='text' className=' w-full bg-white border border-darkash p-2 rounded-lg'/>
                </div>
                <div className='pb-3'>
                    <p>Last Name</p>
                    <Input type='text' className='w-full bg-white border border-darkash p-2 rounded-lg'/>
                </div>
                <div className='pb-3'>
                    <p>Email</p>
                    <Input type='mail' className='w-full bg-white border border-darkash p-2 rounded-lg'/>
                </div>
                <div className='pb-3'>
                    <p>Phone Number</p>
                    <Input type='number' className='appearance-none focus:outline-none [&::-webkit-inner-spin-button]:appearance-none 
                    [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance:textfield] w-full bg-white border border-darkash p-2 rounded-lg'/>
                </div>
            </div>
            <Bar className='w-full h-1 border-b border-darkash mt-2 mb-4'/>
            <Flex className='justify-end items-center px-5'>
                <Button className='bg-ash'>
                    Cancel
                </Button>
                <Button className='bg-dark-green text-white ml-3'>
                    Save Update
                </Button>
            </Flex>
        </div>
    </>
  )
}

export default editprofile