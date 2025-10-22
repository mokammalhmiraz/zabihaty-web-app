"use client"
import React, {useState} from 'react'
import Image from 'next/image'
import SubHead from '@/app/components/headers/sub-head'
import Flex from '@/app/components/common/flex'
import Input from '@/app/components/common/input'
import Button from '@/app/components/common/button'
import CreditCard from '@/assets/payment/credit-card.png'
import DebitCard from '@/assets/payment/debit-card.png'
import GooglePay from '@/assets/payment/google-pay.png'
import ApplePay from '@/assets/payment/apple-pay.png'
import EbtSnap from '@/assets/payment/ebt-snap.png'

const payment = ({children,onClose}) => {
    const [visibleSection, setVisibleSection] = useState(null);

    const handleToggle = (section) => {
        setVisibleSection((prevSection) => (prevSection === section ? null : section));
    };

    // const [isPaymentCard, setIsPaymentCard] = useState(true);

    // const closePopup = () => {
    //     setIsPaymentCardVisible(false); // Close the modal
    // };
    return (
        <>
            <div className='bg-white rounded-2xl p-10'>
                {children}
                {/* <IoMdClose size={25} onClick={closePopup}/> */}
                <SubHead className='text-center text-dark-green text-30 pb-10'>Choose payment methods</SubHead>
                <Flex className='bg-ash py-8 px-10 rounded-2xl flex-col'>
                    <div className='bg-white w-full py-4 px-3 rounded-2xl mb-5'>
                        {visibleSection !== "section1" && (
                            <div onClick={() => handleToggle("section1")}>
                                <Flex className='items-center card cursor-pointer'>
                                    <Image src={CreditCard} alt='CreditCard'/>
                                    <div className='pl-2'>
                                        <SubHead className='font-medium'>Credit Card</SubHead>
                                        <p className='text-ash-black'>Takes minutes for completed</p>
                                    </div>
                                </Flex>
                            </div>
                        )}
                        {visibleSection === "section1" && (
                            <div className='info pt-2'>
                                <SubHead className='font-medium pb-5'>Credit Card</SubHead>
                                <Input type='Number' placeholder='Card Number' className='rounded-2xl py-3 px-5 bg-ash text-dark appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance]:textfield w-full'/>
                                <Flex className='pt-4'>
                                    <Input type='month' placeholder='Expired Date' className='rounded-2xl mr-2 py-3 px-5 bg-ash text-dark w-full'/>
                                    <Input type='number' placeholder='CC' className='rounded-2xl ml-2 py-3 px-5 bg-ash text-dark appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance]:textfield w-full'/>
                                </Flex>
                            </div>
                        )}
                    </div>
                    <div className='bg-white w-full py-4 px-3 rounded-2xl mb-5'>
                        {visibleSection !== "section2" && (
                            <div onClick={() => handleToggle("section2")}>
                                <Flex className='items-center card cursor-pointer'>
                                    <Image src={DebitCard} alt='DebitCard'/>
                                    <div className='pl-2'>
                                        <SubHead className='font-medium'>Debit Card</SubHead>
                                        <p className='text-ash-black'>It will takes several minutes</p>
                                    </div>
                                </Flex>
                            </div>
                        )}
                        {visibleSection === "section2" && (
                            <div className='info pt-2'>
                                <SubHead className='font-medium pb-5'>Debit Card</SubHead>
                                <Input type='Number' placeholder='Card Number' className='rounded-2xl py-3 px-5 bg-ash text-dark appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance]:textfield w-full'/>
                                <Flex className='pt-4'>
                                    <Input type='month' placeholder='Expired Date' className='rounded-2xl mr-2 py-3 px-5 bg-ash text-dark w-full'/>
                                    <Input type='number' placeholder='CC' className='rounded-2xl ml-2 py-3 px-5 bg-ash text-dark appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance]:textfield w-full'/>
                                </Flex>
                            </div>
                        )}
                    </div>
                    <div className='bg-white w-full py-4 px-3 rounded-2xl mb-5'>
                        {visibleSection !== "section3" && (
                            <div onClick={() => handleToggle("section3")}>
                                <Flex className='items-center card cursor-pointer'>
                                    <Image src={GooglePay} alt='GooglePay'/>
                                    <div className='pl-2'>
                                        <SubHead className='font-medium'>Google Play</SubHead>
                                        <p className='text-ash-black'>Cashback 30% waiting you</p>
                                    </div>
                                </Flex>
                            </div>
                        )}
                        {visibleSection === "section3" && (
                            <div className='info pt-2'>
                                <SubHead className='font-medium pb-5'>Google Play</SubHead>
                                <Input type='Number' placeholder='Card Number' className='rounded-2xl py-3 px-5 bg-ash text-dark appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance]:textfield w-full'/>
                                <Flex className='pt-4'>
                                    <Input type='month' placeholder='Expired Date' className='rounded-2xl mr-2 py-3 px-5 bg-ash text-dark w-full'/>
                                    <Input type='number' placeholder='CC' className='rounded-2xl ml-2 py-3 px-5 bg-ash text-dark appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance]:textfield w-full'/>
                                </Flex>
                            </div>
                        )}
                    </div>
                    <div className='bg-white w-full py-4 px-3 rounded-2xl mb-5'>
                        {visibleSection !== "section4" && (
                            <div onClick={() => handleToggle("section4")}>
                                <Flex className='items-center card cursor-pointer'>
                                    <Image src={ApplePay} alt='ApplePay'/>
                                    <div className='pl-2'>
                                        <SubHead className='font-medium'>Apple Play</SubHead>
                                        <p className='text-ash-black'>Cashback 10% new user</p>
                                    </div>
                                </Flex>
                            </div>
                        )}
                        {visibleSection === "section4" && (
                            <div className='info pt-2'>
                                <SubHead className='font-medium pb-5'>Apple Play</SubHead>
                                <Input type='Number' placeholder='Card Number' className='rounded-2xl py-3 px-5 bg-ash text-dark appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance]:textfield w-full'/>
                                <Flex className='pt-4'>
                                    <Input type='month' placeholder='Expired Date' className='rounded-2xl mr-2 py-3 px-5 bg-ash text-dark w-full'/>
                                    <Input type='number' placeholder='CC' className='rounded-2xl ml-2 py-3 px-5 bg-ash text-dark appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance]:textfield w-full'/>
                                </Flex>
                            </div>
                        )}
                    </div>
                    <div className='bg-white w-full py-4 px-3 rounded-2xl mb-5'>
                        {visibleSection !== "section5" && (
                            <div onClick={() => handleToggle("section5")}>
                                <Flex className='items-center card cursor-pointer'>
                                    <Image src={EbtSnap} alt='EbtSnap'/>
                                    <div className='pl-2'>
                                        <SubHead className='font-medium'>EBT SNAP</SubHead>
                                    </div>
                                </Flex>
                            </div>
                        )}
                        {visibleSection === "section5" && (
                            <div className='info pt-2'>
                                <SubHead className='font-medium pb-5'>EBT SNAP</SubHead>
                                <Input type='Number' placeholder='Card Number' className='rounded-2xl py-3 px-5 bg-ash text-dark appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance]:textfield w-full'/>
                                <Flex className='pt-4'>
                                    <Input type='month' placeholder='Expired Date' className='rounded-2xl mr-2 py-3 px-5 bg-ash text-dark w-full'/>
                                    <Input type='number' placeholder='CC' className='rounded-2xl ml-2 py-3 px-5 bg-ash text-dark appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance]:textfield w-full'/>
                                </Flex>
                            </div>
                        )}
                    </div>
                </Flex>
                <Flex className='justify-center pt-5'>
                    <Button onClick={onClose} className='bg-maroon-red text-white px-100 py-5 mr-2'>Cancel</Button>
                    <Button className='bg-dark-green text-white px-100 py-5 ml-2'>Make Payment</Button>
                </Flex>
            </div>
        </>
    )
}

export default payment