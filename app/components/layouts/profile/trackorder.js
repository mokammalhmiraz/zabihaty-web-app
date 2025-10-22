import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Flex from '@/app/components/common/flex'
import SubHead from '@/app/components/headers/sub-head'
import Button from '@/app/components/common/button'
import Bar from '@/app/components/common/bar'
import User from '@/assets/user/Avatar.png'
import { IoTimeOutline } from "react-icons/io5"
import { CiLocationOn } from "react-icons/ci"
import { FaPhone } from "react-icons/fa6"
import { IoIosMail } from "react-icons/io"
import { FaCheck } from "react-icons/fa6"
import { IoIosClose } from "react-icons/io"

const Trackorder = ({time,fulladdress,username,shortaddress,userid,orderid,estimatedtime,ordertime,maptrack,children,onClose}) => {
    return (
        <>
            <div className='w-full py-5 px-10 bg-white rounded-lg'>
                <IoIosClose onClick={onClose} size={30}/>
                <SubHead className='text-center text-dark-green text-30 pb-3'>
                    Track Your Product
                </SubHead>
                <div>
                    <div className='bg-white p-4 rounded-lg shadow-md'>
                        <Flex className='items-center mb-2'>
                            <IoTimeOutline size={25} className='text-dark-green'/>
                            <SubHead className='text-dark-green pl-2'>Delivery {time}</SubHead>
                        </Flex>
                        <Flex className='items-center pt-2'>
                            <CiLocationOn size={25} className='text-dark-green'/>
                            <div className=' pl-2'>
                                <SubHead className='text-dark-green'>
                                    {shortaddress}
                                </SubHead>
                                <p className='text-dark-green'>{fulladdress}</p>
                            </div>
                        </Flex>
                    </div>
                    <Flex className='justify-between items-center bg-white p-3 rounded-lg shadow-md mt-3 mb-2'>
                        <Flex className='items-center'>
                            <Image src={User} alt='user' className='w-[45px]'/>
                            <div className='pl-3'>
                                <SubHead className='text-dark-green'>
                                    {username}
                                </SubHead>
                                <p className='text-dark-green'>{userid}</p>
                            </div>
                        </Flex>
                        <Flex className='items-center'>
                            <FaPhone size={20} className='text-dark-green'/>
                            <IoIosMail size={25} className='text-dark-green ml-3'/>
                        </Flex>
                    </Flex>
                    <div className='bg-white py-3 rounded-lg shadow-md'>
                        <Flex className='justify-between items-center px-3'>
                            <div>
                                <p className='text-dark-green'>Order Detail</p>
                                <SubHead className='text-dark-green'>{orderid}</SubHead>
                            </div>
                            <Button className='text-maroon-red border-maroon-red'>Cancel Order</Button>
                        </Flex>
                        <Bar className='w-full border-b h-1 my-4'/>
                        <div className='px-3'>
                            <p className='text-dark-green'>Estimations arrived</p>
                            <SubHead className='text-dark-green'>{estimatedtime}</SubHead>
                        </div>
                        <div className='px-3 py-5'>
                            <Flex className='items-center'>
                                <div className='border border-dotted border-maroon-red flex justify-center items-center w-10 h-10 rounded-full'>
                                    <FaCheck className='text-maroon-red'/>
                                </div>
                                <div className='pl-3'>
                                    <SubHead className='text-dark-green'>
                                        Order Placed
                                    </SubHead>
                                    <p className='text-dark-green'>{ordertime}</p>
                                </div>
                            </Flex>
                            <Bar className='w-1 border-l border-dotted border-maroon-red h-50 ml-5 mt-3'/>
                            <Flex className='items-center'>
                                <div className='border border-dotted border-maroon-red flex justify-center items-center w-10 h-10 rounded-full'>
                                    <FaCheck className='text-maroon-red'/>
                                </div>
                                <div className='pl-3'>
                                    <SubHead className='text-dark-green'>
                                        Delivering
                                    </SubHead>
                                    <p className='text-dark-green'>Your order is on the way</p>
                                    <Link href={maptrack} className='text-maroon-red'>Track on maps</Link>
                                </div>
                            </Flex>
                            <Bar className='w-1 border-l border-dotted border-maroon-red h-50 ml-5 mb-3'/>
                            <Flex className='items-center'>
                                <div className='border border-dotted border-maroon-red flex justify-center items-center w-10 h-10 rounded-full'>
                                    {children}
                                    {/* <FaCheck className='text-maroon-red'/> */}
                                </div>
                                <div className='pl-3'>
                                    <SubHead className='text-dark-green'>
                                        Order Delivered
                                    </SubHead>
                                </div>
                            </Flex>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Trackorder