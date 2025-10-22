import React, {useState} from 'react'
import Image from 'next/image'
import Flex from '@/app/components/common/flex'
import SubHead from '@/app/components/headers/sub-head'
import Button from '@/app/components/common/button'
import Payment from '@/app/components/common/payment'
import User from '@/assets/userprofile/profile-img.png'
import Badge from '@/assets/userprofile/badge.png'
import Points from '@/assets/userprofile/points.png'
import Editprofile from '@/app/components/layouts/profile/editprofile'
import Editphoto from '@/app/components/layouts/profile/editphoto'
import TransferBalance from '@/app/components/layouts/profile/transferbalance'
import Changepassword from '@/app/components/layouts/profile/changepassword'
import { MdOutlineEdit } from "react-icons/md"
import { BsHouse } from "react-icons/bs"
import { FaAngleRight } from "react-icons/fa6"
import { CiWallet } from "react-icons/ci"
import { IoMdShare } from "react-icons/io"
import { RiLockPasswordFill } from "react-icons/ri"

const Profiledetails = () => {
    const [isEditProfileVisible, setisEditProfileVisible] = useState(false);
    const [isEditPhotoVisible, setisEditPhotoVisible] = useState(false);
    const [isFundVisible, setIsFundVisible] = useState(false);
    const [isPaymentVisible, setIsPaymentVisible] = useState(false);
    const [isChangePasswordVisible, setIsChangePasswordVisible] = useState(false);
    const user = JSON.parse(localStorage.getItem("user"));
    
    console.log(user);

    const openEditProfile = () => {
        setisEditProfileVisible(true);
    };
    const openFundTransfer = () => {
        setIsFundVisible(true);
    };
    const openPayment = () => {
        setIsPaymentVisible(true);
    };
    const openEditPhoto = () => {
        setisEditPhotoVisible(true);
    };
    const openChangePassword = () => {
        setIsChangePasswordVisible(true);
    };
    const closePopup = () => {
        setisEditProfileVisible(false);
        setisEditPhotoVisible(false);
        setIsFundVisible(false);
        setIsPaymentVisible(false);
        setIsChangePasswordVisible(false);
    };
    return (
        <>  
            {isEditProfileVisible && (
                <>
                    <div className='fixed inset-0 z-50 flex justify-center items-center overflow-hidden backdrop-blur'>
                        <div className='w-full h-full bg-darkash bg-opacity-40 absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 overflow-hidden'>
                            <div className='w-[30%] mx-auto pt-[45%] -translate-y-1/2'>
                                <Editprofile onClose={closePopup}/>
                            </div>
                        </div>
                    </div>
                </>
            )}
            {isEditPhotoVisible && (
                <>
                    <div className='fixed inset-0 z-50 flex justify-center items-center overflow-hidden backdrop-blur'>
                        <div className='w-full h-full bg-darkash bg-opacity-40 absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 overflow-hidden'>
                            <div className='w-[20%] mx-auto pt-[45%] -translate-y-1/2'>
                                <Editphoto onClose={closePopup}/>
                            </div>
                        </div>
                    </div>
                </>
            )}
            {isFundVisible && (
                <>
                    <div className='fixed inset-0 z-50 flex justify-center items-center overflow-hidden backdrop-blur'>
                        <div className='w-full h-full bg-darkash bg-opacity-40 absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 overflow-hidden'>
                            <div className='w-[20%] mx-auto pt-[45%] -translate-y-1/2'>
                                <TransferBalance onClose={closePopup}/>
                            </div>
                        </div>
                    </div>
                </>
            )}
            {isPaymentVisible && (
                <>
                    <div className='fixed inset-0 z-50 flex justify-center items-center overflow-hidden backdrop-blur'>
                        <div className='w-full h-full bg-darkash bg-opacity-40 absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 overflow-hidden'>
                            <div className='w-[50%] mx-auto pt-[45%] -translate-y-1/2'>
                            <Payment onClose={closePopup}/>
                            </div>
                        </div>
                    </div>
                </>
            )}
            {isChangePasswordVisible && (
                <>
                    <div className='fixed inset-0 z-50 flex justify-center items-center overflow-hidden backdrop-blur'>
                        <div className='w-full h-full bg-darkash bg-opacity-40 absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 overflow-hidden'>
                            <div className='w-[30%] mx-auto pt-[45%] -translate-y-1/2'>
                                <Changepassword onClose={closePopup}/>
                            </div>
                        </div>
                    </div>
                </>
            )}
            <div className='w-full p-10 bg-white'>
                <Flex>
                    <div className='w-full mr-5'>
                        <div className='userprofile-bg rounded-2xl overflow-hidden bg-pale-green'>
                            <Flex className='items-start justify-between p-5 py-8'>
                                <div>
                                    <div className='relative'>
                                        <Image src={User} alt='User'/>
                                        <div className='bg-light-green absolute top-0 left-[70px] p-1 rounded-full border border-green'>
                                            <MdOutlineEdit onClick={openEditPhoto} className='text-green'/>
                                        </div>
                                    </div>
                                    <SubHead className='text-25 pt-5 pb-3'>{user.username}</SubHead>
                                    <p><span className='bg-dark-green text-white px-2 py-1 rounded-lg'>Memeber</span> <span className='text-darkash pl-2'>Since 29 March 2024</span></p>
                                </div>
                                    <Button onClick={openEditProfile} className='bg-white'>Edit Profile</Button>
                            </Flex>
                        </div>
                        <Flex className='items-center justify-center bg-ash py-6 mt-10 rounded-2xl'>
                            <Image src={Badge} alt='Badge'/>
                            <p>Become a special Customer !</p>
                        </Flex>
                        <Flex className='justify-between items-center p-5 mt-5'>
                            <div>
                                <Flex className='items-center'>
                                    <BsHouse className='text-dark-green' size={20}/>
                                    <p className='pl-2 text-dark-green text-18'>My saved addresses</p>
                                </Flex>
                            </div>
                            <FaAngleRight className='text-dark-green' size={20}/>
                        </Flex>
                        <Flex className='justify-between items-center p-5 mt-5'>
                            <div onClick={openPayment} className='cursor-pointer'>
                                <Flex className='items-center'>
                                    <CiWallet className='text-dark-green' size={20}/>
                                    <p className='pl-2 text-dark-green text-18'>Saved payment methods</p>
                                </Flex>
                            </div>
                            <FaAngleRight className='text-dark-green' size={20}/>
                        </Flex>
                        <Flex className='justify-between items-center p-5 mt-5'>
                            <Flex className='items-center'>
                                <IoMdShare className='text-dark-green' size={20}/>
                                <p className='pl-2 text-dark-green text-18'>Referrals</p>
                            </Flex>
                            <FaAngleRight className='text-dark-green' size={20}/>
                        </Flex>
                        <Flex className='justify-between items-center p-5 mt-5'>
                            <div onClick={openChangePassword}>
                                <Flex className='items-center'>
                                    <RiLockPasswordFill className='text-dark-green' size={20}/>
                                    <p className='pl-2 text-dark-green text-18'>Change Password</p>
                                </Flex>
                            </div>
                            <FaAngleRight className='text-dark-green' size={20}/>
                        </Flex>
                    </div>
                    <div className='w-full ml-5'>
                        <div className='text-center flex flex-col items-center'>
                            <Image src={Points} alt='Points'/>
                            <SubHead className='text-dark-green text-30'>My Points</SubHead>
                            <p className='text-darkash'>Current Balance: <span className='font-semibold text-dark-green'>300 points</span></p>
                            <p className='text-darkash'>Every point counts.</p>
                        </div>
                        <div className='bg-pale-green p-10 rounded-2xl mt-5'>
                            <Flex className='justify-between pb-5'>
                                <SubHead className='text-20'>My Wallet balance</SubHead>
                                <p className='text-20'>$500</p>
                            </Flex>
                            <Button onClick={openPayment} className='w-full bg-dark-green text-white mb-3 py-4 text-20'>Add Funds to Your Wallet</Button>
                            <Button onClick={openFundTransfer} className='w-full bg-dark-green text-white py-4 text-20'>Transfer Balance</Button>
                        </div>
                    </div>
                </Flex>
            </div>
        </>
    )
}

export default Profiledetails