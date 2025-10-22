"use client"
import React,{useState} from 'react'
import Image from 'next/image'
import Flex from '@/app/components/common/flex'
import Logo from '@/assets/images/logo.png'
import Button from '@/app/components/common/button'
import Input from '@/app/components/common/input'
import Ordercard from '@/app/components/layouts/profile/ordercard'
import Profile from '@/app/components/layouts/profile/profiledetails'
import TrackOrder from '@/app/components/layouts/profile/trackorder'
import Logout from '@/app/components/layouts/profile/logout'
import { FaRegUserCircle } from "react-icons/fa"
import { RiFileList3Fill } from "react-icons/ri"
import { FaHome } from "react-icons/fa"
import { IoIosLogOut } from "react-icons/io"
import { CiSearch } from "react-icons/ci"
import { FaCheck } from "react-icons/fa6"
import { MdOutlineViewInAr } from "react-icons/md"

const Dashboard = () => {
    const [isPopupVisible, setIsPopupVisible] = useState(false);
    const [isOrderVisible, setIsOrderVisible] = useState(false);
    const [isProfileVisible, setIsProfileVisible] = useState(true);
    const [isLogoutVisible, setIsLogoutVisible] = useState(false);
    const user = JSON.parse(localStorage.getItem("user"));

    // Open popup
    const openProfile = () => {
        setIsProfileVisible(true);
        setIsOrderVisible(false)
    };
    const openOrder = () => {
        setIsProfileVisible(false);
        setIsOrderVisible(true)
    };
    const openPopup = () => {
        setIsPopupVisible(true);
    };
    const openLogout = () => {
        setIsLogoutVisible(true);
    };
    
    const closePopup = () => {
        setIsPopupVisible(false);
        setIsLogoutVisible(false);
    };
    return (
        <>
            {isPopupVisible && (
                <>
                    <div className='fixed inset-0 z-50 flex justify-center items-center overflow-hidden backdrop-blur'>
                        <div className='w-full h-full bg-darkash bg-opacity-40 absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 overflow-hidden'>
                            <div className='w-[30%] mx-auto pt-[45%] -translate-y-1/2'>
                                <TrackOrder onClose={closePopup} time='Today at 05.40 pm' fulladdress='Jl.H.Agus Salim No.45, rt 01/02, kec.Menteng...' shortaddress='Jl.H.Agus Salim No.45' username='Abdullah Rahman' userid='B1911FCJ'
                                    orderid='OD1817192IK' estimatedtime='15 minutes' ordertime='01.10PM. 30 August 2024' maptrack='#'>
                                        <FaCheck className='text-maroon-red'/>
                                </TrackOrder>
                            </div>
                        </div>
                    </div>
                </>
            )}
            {isLogoutVisible && (
                <>
                    <div className='fixed inset-0 z-50 flex justify-center items-center overflow-hidden backdrop-blur'>
                        <div className='w-full h-full bg-darkash bg-opacity-40 absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 overflow-hidden'>
                            <div className='w-[30%] mx-auto pt-[45%] -translate-y-1/2'>
                                <Logout onClose={closePopup}/>
                            </div>
                        </div>
                    </div>
                </>
            )}
        
            <Flex className=''>
                <div className='w-1/5 h-dvh px-8 py-10'>
                    <Flex className='justify-center'>
                        <Image src={Logo} alt='Logo' className='w-[50%]'/>
                    </Flex>
                    <Flex className='flex-col justify-between h-full mt-5'>
                        <Flex className='flex-col'>
                            <Button className='flex items-center justify-center py-3 rounded bg-dark-green mb-4'><FaRegUserCircle size={20} className='text-white'/><span className='pl-3 text-white text-18' onClick={openProfile}>Profile</span></Button>
                            <Button className='flex items-center justify-center py-3 rounded bg-dark-green'><RiFileList3Fill size={20} className='text-white'/><span className='pl-3 text-white text-18' onClick={openOrder}>Order Tracking</span></Button>
                        </Flex>
                        <Flex className='flex-col'>
                            <Button className='flex items-center justify-center py-3 rounded bg-dark-green mb-4'><FaHome size={20} className='text-white'/><span className='pl-3 text-white text-18'>Go to Home</span></Button>
                            <Button onClick={openLogout} className='flex items-center justify-center py-3 rounded bg-maroon-red'><IoIosLogOut size={20} className='text-white'/><span className='pl-3 text-white text-18'>Log Out</span></Button>
                        </Flex>
                    </Flex>
                </div>
                {isOrderVisible && (
                    <div className='w-full bg-white p-10'>
                        <Flex className='items-center bg-ash w-min py-3 px-8 rounded-xl mb-10'>
                            <CiSearch size={20}/>
                            <Input type={"text"} placeholder={"Search order ID here"} className='bg-transparent pl-5 text-darkash placeholder-darkash placeholder:text-16' />
                        </Flex>
                        <div className='grid grid-cols-4 gap-5'>
                            <Ordercard>
                                <Button onClick={openPopup} className='flex items-center w-full justify-center mt-8 py-3 bg-pale-yellow'>
                                    <MdOutlineViewInAr size={20}/>
                                    <span className='pl-2 font-bold text-18'>View Details</span>
                                </Button>
                            </Ordercard>
                            <Ordercard>
                                <Button onClick={openPopup} className='flex items-center w-full justify-center mt-8 py-3 bg-pale-yellow'>
                                    <MdOutlineViewInAr size={20}/>
                                    <span className='pl-2 font-bold text-18'>View Details</span>
                                </Button>
                            </Ordercard>
                            <Ordercard>
                                <Button onClick={openPopup} className='flex items-center w-full justify-center mt-8 py-3 bg-pale-yellow'>
                                    <MdOutlineViewInAr size={20}/>
                                    <span className='pl-2 font-bold text-18'>View Details</span>
                                </Button>
                            </Ordercard>
                            <Ordercard>
                                <Button onClick={openPopup} className='flex items-center w-full justify-center mt-8 py-3 bg-pale-yellow'>
                                    <MdOutlineViewInAr size={20}/>
                                    <span className='pl-2 font-bold text-18'>View Details</span>
                                </Button>
                            </Ordercard>
                            <Ordercard>
                                <Button onClick={openPopup} className='flex items-center w-full justify-center mt-8 py-3 bg-pale-yellow'>
                                    <MdOutlineViewInAr size={20}/>
                                    <span className='pl-2 font-bold text-18'>View Details</span>
                                </Button>
                            </Ordercard>
                            <Ordercard>
                                <Button onClick={openPopup} className='flex items-center w-full justify-center mt-8 py-3 bg-pale-yellow'>
                                    <MdOutlineViewInAr size={20}/>
                                    <span className='pl-2 font-bold text-18'>View Details</span>
                                </Button>
                            </Ordercard>
                        </div>
                    </div>
                )}
                
                {isProfileVisible && (
                    <>
                    <Profile />
                    </>
                )}
            </Flex>
        </>
    )
}

export default Dashboard