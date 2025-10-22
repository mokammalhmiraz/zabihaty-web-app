"use client";
import React, { useState,useEffect,useContext } from "react";
import Image from 'next/image'
import Link from 'next/link'
import Flex from '@/app/components/common/flex'
import Input from '@/app/components/common/input'
import Button from '@/app/components/common/button'
import SubHead from '@/app/components/headers/sub-head'
import Background from '@/app/components/common/background'
import Bar from '@/app/components/common/bar'
import RegistrationAvater from '@/assets/Auth/registration.png'
import logo from '@/assets/images/logo-white.png'
import Facebook from '@/assets/Auth/facebook.png'
import Google from '@/assets/Auth/google.png'
import Apple from '@/assets/Auth/apple.png'
import { IoIosMail } from "react-icons/io";
import { IoIosLock } from "react-icons/io";
import { AuthContext } from "@/app/auth/context/AuthContext";
import axiosInstance from "@/app/auth/utils/axiosInstance";



const Registration = ({children}) => {
    const [activeToggle, setActiveToggle] = useState(1); // Track the active toggle button
    const [countdown, setCountdown] = useState(10);
    const [showFirstDiv, setShowFirstDiv] = useState(true);
    const [showResend, setShowResend] = useState(false); // Track which div is visible
    const [resetTimer, setresetTimer] = useState(true);
    const [statement, setstatement] = useState(true);
    const [username, setusername] = useState("");
    const [email, setemail] = useState("");
    const [number, setnumber] = useState()
    const [password, setpassword] = useState("")
    const [confirmnewpassword, setconfirmnewpassword] = useState("")
    const [errorMessage, setErrorMessage] = useState(""); // Error message state
    const [otp, setOtp] = useState(['', '', '', '', '', '']); // Store the OTP digits
    const { register, verifyEmail , resendVerificationCode } = useContext(AuthContext);
    

    const handleRegister = async (e) => {
        if (password !== confirmnewpassword) {
            setErrorMessage("Passwords do not match.");
            return;
        } else {
            e.preventDefault();
            setErrorMessage("");
            try {
                await register( email, number, username, password ); // Correctly call the login function
                // Redirect to the dashboard
                //   window.location.href = "/dashboard";
                setActiveToggle(2);
                setCountdown(10); // Reset countdown to 60 seconds
                setShowResend(false);
            } catch (error) {
                setErrorMessage("Registration failed. Please check your credentials.");
                console.error("Registration failed", error);
            }
        }
        
    };
    
      const handleOtpChange = (e, index) => {
        const value = e.target.value;
        if (/[^0-9]/.test(value)) return; // Prevent non-numeric input
    
        // Update the OTP state
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        console.log(newOtp);
        // Move focus to the next input field if the current field is filled
        if (value && index < 5) {
          document.getElementById(`otp-input-${index + 1}`).focus();
        }
      };
    
      const handleBackspace = (e, index) => {
        if (e.key === 'Backspace' && !otp[index]) {
          if (index > 0) {
            document.getElementById(`otp-input-${index - 1}`).focus();
          }
        }
      };

    // Function to handle toggle button click
    const handleToggleClick = async (e) => {
        e.preventDefault();
        try {
          const otpCode = otp.join('');
          const response = await axiosInstance.post("http://localhost:3000/api/auth/verify-code", { 
            email: email,
            code: otpCode,
          });
          
          if (response.data.status === "verified") {
            window.location.href = "/";
            alert("Verification successful");
          } else {

          }
        } catch (error) {
          alert(error);
        }
      };

    // Countdown effect
    const handleResetTimer = () => {
        resendVerificationCode(email, number);
        setresetTimer(!resetTimer);
        setCountdown(10);
        setstatement(true)
    }
    useEffect(() => {
        let timer;
        if (activeToggle === 2 && countdown > 0) {
        timer = setTimeout(() => setCountdown((prev) => prev - 1), 1000);
        } else if (countdown === 0) {
        setresetTimer(!resetTimer);
        setstatement(false)
        setShowResend(true); // Show resend option after countdown ends
        }
        return () => clearTimeout(timer); // Cleanup timer on unmount
    }, [activeToggle, countdown]);
  return (
    <>
        <div className=''>
            <div className=''>
                <div className='bg-ash-black lg:p-10 xs:p-0 relative rounded-3xl 2xl:top-0 lg:top-[80px] md:top-[230px] xs:top-[300px]'>
                    <div className="md:hidden xs:block">
                        <div>{children}</div>
                    </div>
                    <Flex className='lg:justify-between xs:justify-center lg:pt-0 md:pt-8 md:pb-0 xs:pb-8'>
                        <Flex className='flex-col justify-between lg:block xs:hidden'>
                            <div>
                                <div>{children}</div>
                            </div>
                            <Image src={logo} className="xs:hidden" alt='Logo'/>
                        </Flex>
                        <div className='relative lg:w-2/5'>
                            <div className='absolute z-20 -left-[20px] bg-white opacity-40 w-full h-[90%] rounded-2xl top-1/2 -translate-y-1/2 lg:inline xs:hidden'></div>
                            <div className='absolute z-10 -left-[40px] bg-white opacity-20 w-full h-[75%] rounded-2xl top-1/2 -translate-y-1/2 lg:inline xs:hidden'></div>
                            <div className='absolute z-0 -left-[60px] bg-white opacity-10 w-full h-[60%] rounded-2xl top-1/2 -translate-y-1/2 lg:inline xs:hidden'></div>
                            <div className='lg:w-full lg:relative z-30 bg-white px-5 py-10 rounded-3xl'>

                                <form onSubmit={handleRegister}>
                                    {activeToggle === 1 && (
                                        <>
                                            <div className='pb-4'>
                                                <Flex className='items-center border rounded-xl px-5 py-3'>
                                                    <IoIosMail size={30} className='text-pale-yellow' />
                                                    <Input onChange={(e)=>setnumber(e.target.value)} required type={"number"} placeholder={"Phone number"} className='w-full ml-2 focus:outline-none' />
                                                </Flex>
                                            </div>
                                            <div className='pb-4'>
                                                <Flex className='items-center border rounded-xl px-5 py-3'>
                                                    <IoIosMail size={30} className='text-pale-yellow' />
                                                    <Input onChange={(e)=>setemail(e.target.value)} required type={"email"} placeholder={"Email"} className='w-full ml-2' />
                                                </Flex>
                                            </div>
                                            <div className='pb-4'>
                                                <Flex className='items-center border rounded-xl px-5 py-3'>
                                                    <IoIosMail size={30} className='text-pale-yellow' />
                                                    <Input onChange={(e)=>setusername(e.target.value)} required type={"text"} placeholder={"Username"} className='w-full ml-2' />
                                                </Flex>
                                            </div>
                                            <div className='pb-4'>
                                                <Flex className='items-center border rounded-xl px-5 py-3'>
                                                    <IoIosLock size={30} className='text-pale-yellow' />
                                                    <Input onChange={(e)=>setpassword(e.target.value)} required type={"password"} placeholder={"Password"} className='w-full ml-2' />
                                                </Flex>
                                            </div>
                                            <div className='pb-4'>
                                                <Flex className='items-center border rounded-xl px-5 py-3'>
                                                    <IoIosLock size={30} className='text-pale-yellow' />
                                                    <Input onChange={(e)=>setconfirmnewpassword(e.target.value)} required type={"password"} placeholder={"Confirm password"} className='w-full ml-2' />
                                                </Flex>
                                            </div>
                                            <Button type='submit'  className='flex items-center w-full flex justify-center items-center border-none py-5 mb-3 bg-dark text-white'>
                                                <span className='pl-2 text-20'>Create Account</span>
                                            </Button>
                                        </>
                                    )}
                                </form>
                               
                                <form onSubmit={handleToggleClick}>
                                    {activeToggle === 2 && (
                                        <>
                                            <div className='text-center'>
                                                <SubHead className='text-36 pb-5'>Enter Code</SubHead>
                                                <p className='text-20'>We’ve sent an SMS with an activation code to your mail <span className='text-maroon-red font-semibold'>{email}</span></p>
                                                <Flex className='otp-container justify-around items-center my-10'>
                                                    {otp.map((digit, index) => (
                                                        <input
                                                        required
                                                        key={index}
                                                        id={`otp-input-${index}`}
                                                        type="text"
                                                        value={digit}
                                                        onChange={(e) => handleOtpChange(e, index)} onKeyDown={(e) => handleBackspace(e, index)}
                                                        maxLength="1"
                                                        style={{
                                                            width: '50px',
                                                            height: '50px',
                                                            textAlign: 'center',
                                                            fontSize: '35px',
                                                            border: '1px solid #ccc',
                                                            borderRadius: '16px',
                                                            outline: 'none',
                                                        }}
                                                        className='focus:border-dark-green focus:ring focus:ring-dark-green'
                                                        />
                                                    ))}
                                                </Flex>
                                            </div>
                                            <Button type='submit' className='flex items-center w-full flex justify-center items-center border-none py-5 mb-3 bg-dark text-white'>
                                                <span className='pl-2 text-20'>Verify</span>
                                            </Button>
                                        </>
                                    )}
                                </form>
                                <div>
                                    {activeToggle === 1 && (
                                        <>
                                            <Flex className='items-center'>
                                                <Bar className='w-full border-b h-1'/>
                                                <span className='px-2'>or</span>
                                                <Bar className='w-full border-b h-1'/>
                                            </Flex>
                                            <Flex className='justify-center py-5'>
                                                <Background className='p-4 border border-black-500 rounded-2xl mx-2'>
                                                    <Image src={Facebook} alt='Facebook'/>
                                                </Background>
                                                <Background className='p-4 border border-black-500 rounded-2xl mx-2'>
                                                    <Image src={Google} alt='Google'/>
                                                </Background>
                                                <Background className='p-4 border border-black-500 rounded-2xl mx-2'>
                                                    <Image src={Apple} alt='Apple'/>
                                                </Background>
                                            </Flex>
                                        </>
                                    )}
                                    
                                    {activeToggle === 2 && (
                                        <Flex className='justify-center font-semibold pb-140'>
                                            {!showResend ? (
                                                <>
                                                    <span className="pr-2">{statement ? "Send code again" : "I didn't receive a code"}</span>
                                                    {`00:${countdown < 10 ? `0${countdown}` : countdown}`}
                                                </>
                                                ) : (
                                                <>
                                                    <span className="pr-2">{statement ? "Send code again" : "I didn't receive a code"}</span>
                                                    {resetTimer ? `00:${countdown < 10 ? `0${countdown}` : countdown}` :  <span onClick={() => handleResetTimer()} className="text-maroon-red cursor-pointer">Resend</span>}
                                                    
                                                </>
                                                )}
                                        </Flex>
                                    )}
                                </div>
                            </div>
                        </div>
                    </Flex>
                    <Image src={RegistrationAvater} alt='RegistrationAvater' className='absolute -bottom-[.5%] left-[50px] w-[50%] z-50 md:block xs:hidden'/>
                </div>
            </div>
        </div>
    </>
  )
}

export default Registration