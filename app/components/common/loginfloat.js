"use client";
import React, { useState } from "react";
import LoginPage from "@/app/auth/login/page";
import SignupPage from "@/app/auth/registration/page";
import { IoMdClose } from "react-icons/io";
import Button from '@/app/components/common/button'
import Flex from '@/app/components/common/flex'

const LoginFloat = ({ setIsLoginVisible }) => {
  const [isLogin, setIsLogin] = useState(true); // State to control which form is visible

  // Close the modal
  const closePopup = () => {
    setIsLoginVisible(false); // Close the modal
  };


  return (
          <>
            
            {/* Conditional Rendering of Login or Signup Form */}
            
            <div className="w-full bg-darkash bg-opacity-40 h-full absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 overflow-y-hidden">
            
                <div className="lg:w-2/3 md:w-5/6 xs:w-full mx-auto pt-[45%] -translate-y-1/2">
                    {isLogin ? 
                    <LoginPage>
                        <Flex className='md:justify-start xs:justify-center xs:pt-2 items-center lg:mb-10 xs:mb-5 relative z-100'>
                            <div className='bg-pale-yellow rounded-full mr-2' onClick={closePopup}>
                                <IoMdClose size={25} />
                            </div>
                            <Flex className='bg-darkash bg-opacity-20 p-2 rounded-full'>
                                <Button className='py-1 px-6 rounded-full mr-2 border-none bg-pale-yellow' onClick={() => setIsLogin(true)}>Login</Button>
                                
                                    <Button className='py-1 px-6 rounded-full border-none bg-transparent text-white' onClick={() => setIsLogin(false)}>Signup</Button>
                                
                            </Flex>
                        </Flex>
                    </LoginPage>  
                    : 
                    <SignupPage>
                        <Flex className='md:justify-start xs:justify-center xs:pt-2 items-center lg:mb-10 xs:mb-5 relative z-100'>
                            <div className='bg-pale-yellow rounded-full mr-2 cursor-pointer' onClick={closePopup}>
                                <IoMdClose size={25} />
                            </div>
                            <Flex className='bg-darkash bg-opacity-20 p-2 rounded-full'>
                                <Button className='py-1 px-6 rounded-full mr-2 border-none bg-transparent text-white' onClick={() => setIsLogin(true)}>Login</Button>
                                
                                    <Button className='py-1 px-6 rounded-full border-none bg-pale-yellow' onClick={() => setIsLogin(false)}>Signup</Button>
                                
                            </Flex>
                        </Flex>
                    </SignupPage>}
                </div>
            </div>
            </>
  );
};

export default LoginFloat;
