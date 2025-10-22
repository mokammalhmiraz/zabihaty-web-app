"use client";
import React, { useState, useEffect, useContext } from "react";
import Image from "next/image";
import Flex from "@/app/components/common/flex";
import Input from "@/app/components/common/input";
import Button from "@/app/components/common/button";
import SubHead from "@/app/components/headers/sub-head";
import Background from "@/app/components/common/background";
import Bar from "@/app/components/common/bar";

import LoginAvater from "@/assets/Auth/login.png";
import ForgotPassAvater from "@/assets/Auth/forgotpasswordavatar.png";
import logo from "@/assets/images/logo-white.png";
import Facebook from "@/assets/Auth/facebook.png";
import Google from "@/assets/Auth/google.png";
import Apple from "@/assets/Auth/apple.png";
import { IoIosMail } from "react-icons/io";
import { IoIosLock } from "react-icons/io";
import { FaUser } from "react-icons/fa6";
import { MdPhone } from "react-icons/md";
import { AuthContext } from "@/app/auth/context/AuthContext";
import axiosInstance from "@/app/auth/utils/axiosInstance";
import { toast } from "react-toastify";
const Login = ({ children }) => {
  const [activeInputToggle, setActiveInputToggle] = useState(1); // Track the active toggle button
  const [activeInputToggleTwo, setActiveInputToggleTwo] = useState(1); // Track the active toggle button
  const [activeToggle, setActiveToggle] = useState(1); // Track the active toggle button
  const [activeOtpToggle, setActiveOtpToggle] = useState(1); // Track the active toggle button
  const [activeResetToggle, setactiveResetToggle] = useState(1); // Track the active toggle button
  const [countdown, setCountdown] = useState(10);
  const [showResend, setShowResend] = useState(false); // Track which div is visible
  const [showPhoneLogin, setshowPhoneLogin] = useState(true); // Track which div is visible
  const [showPhoneLoginTwo, setshowPhoneLoginTwo] = useState(true); // Track which div is visible
  const [showForgot, setshowForgot] = useState(true); // Track which div is visible
  const [showOtp, setshowOtp] = useState(true); // Track which div is visible
  const [showChangePassword, setshowChangePassword] = useState(true); // Track which div is visible
  const [showMainDiv, setshowMainDiv] = useState(true); // Track which div is visible
  const [resetTimer, setresetTimer] = useState(true);
  const [statement, setstatement] = useState(true);
  const [email, setemail] = useState("");
  const [forgotemail, setforgotemail] = useState("");
  const [number, setnumber] = useState()
  const [forgotnumber, setforgotnumber] = useState()
  const [password, setpassword] = useState("")
  const [newpassword, setnewpassword] = useState("")
  const [confirmnewpassword, setconfirmnewpassword] = useState("")
  const [otp, setOtp] = useState(['', '', '', '', '', '']); // Store the OTP digits
  const [errorMessage, setErrorMessage] = useState("");
  const { login, verifyEmail } = useContext(AuthContext);

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    let phone = showPhoneLogin ? "" : number;
    try {
      await login(email, phone, password); // Correctly call the login function
      // Redirect to the dashboard
      window.location.href = "/";
    } catch (error) {
      setErrorMessage("Login failed. Please check your credentials.");
      console.error("Login failed", error);
    }
  };
  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    // let phone = showPhoneLogin ? "" : number;
    try {
      await verifyEmail(forgotemail); // Correctly call the login function
      // Redirect to the dashboard
    //   window.location.href = "/dashboard";
    } catch (error) {
      setErrorMessage("Login failed. Please check your credentials.");
      console.error("Login failed", error);
    }
    setCountdown(10); // Reset countdown to 60 seconds
    setshowForgot(true);
    setShowResend(false); // Hide resend option initially
    setshowOtp(!showOtp);
  };

  const handleOtpChange = (e, index) => {
    const value = e.target.value;
    if (/[^0-9]/.test(value)) return; // Prevent non-numeric input

    // Update the OTP state
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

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
  const handleInputToggleClick = () => {
    setActiveInputToggle(activeInputToggle === 1 ? 2 : 1); // Switch between Toggle 1 and Toggle 2
    setshowPhoneLogin(!showPhoneLogin); // Toggle between the first and second div
    console.log(showPhoneLogin);
  };
  // Function to handle toggle button click
  const handleInputToggleClickTwo = () => {
    setActiveInputToggleTwo(activeInputToggleTwo === 1 ? 2 : 1); // Switch between Toggle 1 and Toggle 2
    setshowPhoneLoginTwo(!showPhoneLoginTwo); // Toggle between the first and second div
    console.log(showPhoneLoginTwo);
  };

  // Function to handle toggle button click
  const handleToggleClick = () => {
    setActiveToggle(activeToggle === 1 ? 2 : 1); // Switch between Toggle 1 and Toggle 2
    setshowForgot(!showForgot);
    setshowPhoneLogin(true);
    setshowMainDiv(!showMainDiv); // Toggle between the first and second div
    console.log(showForgot);
  };

  // Function to handle toggle button click
  const handleOtpToggleClick = () => {
    setActiveOtpToggle(activeOtpToggle === 1 ? 2 : 1); // Switch between Toggle 1 and Toggle 2
    setCountdown(10); // Reset countdown to 60 seconds
    setshowForgot(true);
    setShowResend(false); // Hide resend option initially
    setshowOtp(!showOtp); // Toggle between the first and second div
    console.log(showOtp);
  };
  // Function to handle toggle button click
  const handleVerifyToggleClick = async (e) => {
    e.preventDefault();
    console.log(otp);
    console.log(forgotemail);
        try {
          const otpCode = otp.join('');
          const response = await axiosInstance.post("http://localhost:3000/api/auth/verify-code", { 
            email: forgotemail,
            code: otpCode,
          });
          
          if (response.data.status === "verified") {
            toast.success("Verification successful! Redirecting...", {
              position: "top-left",
              autoClose: 3000,
            });
            setactiveResetToggle(activeResetToggle === 1 ? 2 : 1); // Switch between Toggle 1 and Toggle 2
            setshowOtp(true);
            handleOtpToggleClick(true);
            setshowChangePassword(!showChangePassword); // Toggle between the first and second div
            console.log(showChangePassword);
          } else {
            toast.error(`Verification failed: ${response.data.message}`, {
              position: "top-left",
              autoClose: 3000,
            });
          }
        } catch (error) {
          toast.error("Verification failed. Please try again.", {
            position: "top-right",
            autoClose: 3000,
          });
          console.error("Verification failed", error);
        }
    
  };

  // Function to handle reset toggle button click
  const handleResetToggleClick = () => {
    setActiveInputToggle(activeInputToggle === 1 ? 2 : 1);
    setshowMainDiv(true);
    setshowChangePassword(true);
    setshowPhoneLogin(true);
    setshowForgot(true);
    setshowOtp(true);
  };

  // Countdown effect
  const handleResetTimer = () => {
    setresetTimer(!resetTimer);
    setCountdown(10);
    setstatement(true);
  };
  useEffect(() => {
    let timer;
    if (activeOtpToggle === 2 && countdown > 0) {
      timer = setTimeout(() => setCountdown((prev) => prev - 1), 1000);
    } else if (countdown === 0) {
      setresetTimer(!resetTimer);
      setstatement(false);
      setShowResend(true); // Show resend option after countdown ends
    }
    return () => clearTimeout(timer); // Cleanup timer on unmount
  }, [activeOtpToggle, countdown]);

  return (
    <>
        <div className="bg-dark-green lg:p-8 xs:p-0 relative rounded-3xl 2xl:top-0 lg:top-[80px] md:top-[230px] xs:top-[300px]">
            <div className="md:hidden xs:block">{children}</div>
            <Flex className="lg:justify-between xs:justify-center lg:pt-0 md:pt-8 md:pb-0 xs:pb-8">
                <Flex className="flex-col justify-between lg:flex md:flex xs:hidden">
                    <div>
                        <div>{children}</div>
                        {showMainDiv && (
                            <SubHead className="text-39 leading-none text-white -rotate-7">
                            Order Fresh Meat and <br />
                            Groceries with Just a<br />
                            Few Taps.
                            </SubHead>
                        )}
                    </div>
                    {showMainDiv && <Image className="" src={logo} alt="Logo" />}
                </Flex>
                <div className="lg:relative lg:w-2/5">
                    <div className="absolute z-20 -left-[20px] bg-white opacity-40 w-full h-[90%] rounded-2xl top-1/2 -translate-y-1/2 lg:inline xs:hidden"></div>
                    <div className="absolute z-10 -left-[40px] bg-white opacity-20 w-full h-[75%] rounded-2xl top-1/2 -translate-y-1/2 lg:inline xs:hidden"></div>
                    <div className="absolute z-0 -left-[60px] bg-white opacity-10 w-full h-[60%] rounded-2xl top-1/2 -translate-y-1/2 lg:inline xs:hidden"></div>
                    <div className="lg:w-full lg:relative z-30 bg-white px-5 py-10 rounded-3xl">
                        {!showForgot && (
                            <div className="forgotpassdiv rounded-2xl overflow-hidden mb-5">
                                <div className="bg-black bg-opacity-70 text-center pt-5">
                                    <SubHead className="text-white text-36">
                                    Forgot Password?
                                    </SubHead>
                                    <p className="text-white text-18 px-5 pb-10">
                                    Don't Worry! It Happens. Please Enter Information
                                    Associated With Your Account
                                    </p>
                                </div>
                            </div>
                        )}
                        <div className="text-center">
                            {!showOtp && (
                                <>
                                    <SubHead className="text-36 pb-2">
                                    Please check your email
                                    </SubHead>
                                    <p className="text-16">
                                    We’ve sent 4 digits verification code to{" "}
                                    <span className="text-maroon-red font-semibold">
                                        connect.arnob@gmail.com
                                    </span>
                                    </p>
                                </>
                            )}
                            {!showChangePassword && (
                                <>
                                    <SubHead className="text-36 pb-2">Reset Password</SubHead>
                                    <p className="text-16 pb-5">
                                    Please type something you'll remember
                                    </p>
                                </>
                            )}
                        </div>
                        {/* main */}
                        <form onSubmit={handleLogin}>
                            {showMainDiv && (
                                <>
                                    {showPhoneLogin && (
                                        <div className="pb-4">
                                            <p className="pb-3">Email Address </p>
                                            <Flex className="items-center border rounded-xl px-5 py-3">
                                            <IoIosMail size={30} className="text-pale-yellow" />
                                            <Input
                                                onChange={(e)=>setemail(e.target.value)}
                                                type={"email"}
                                                placeholder={"Enter your email address"}
                                                className="w-full ml-2"
                                                required
                                            />
                                            </Flex>
                                        </div>
                                    )}
                                </>
                            )}
                            {!showPhoneLogin && (
                                <div className="pb-4">
                                    <p className="pb-3">Phone Number </p>
                                    <Flex className="items-center border rounded-xl px-5 py-3">
                                    <MdPhone size={30} className="text-pale-yellow" />
                                    <Input
                                        onChange={(e)=>setnumber(e.target.value)}
                                        type={"number"}
                                        placeholder={"Enter your phone number"}
                                        className="w-full ml-2"
                                        required
                                    />
                                    </Flex>
                                </div>
                            )}
                            {showMainDiv && (
                                <div className="pb-4">
                                    <p className="pb-3">Password</p>
                                    <Flex className="items-center border rounded-xl px-5 py-3">
                                    <IoIosLock size={30} className="text-pale-yellow" />
                                    <Input
                                        onChange={(e)=>setpassword(e.target.value)}
                                        type={"password"}
                                        placeholder={"Enter your password"}
                                        className="w-full ml-2"
                                        required
                                    />
                                    </Flex>
                                </div>
                            )}
                            {showMainDiv && (
                                <>
                                    <Flex className="justify-between pb-7">
                                    <Flex>
                                        <Input type={"checkbox"} className="rounded-full" />
                                        <span className="pl-1">Remember me</span>
                                    </Flex>
                                    <div>
                                        <p
                                        onClick={() => handleToggleClick(1)}
                                        className="cursor-pointer"
                                        >
                                        Forgot Password?
                                        </p>
                                    </div>
                                </Flex>
                                <Button type='submit' className="w-full mb-7 py-3 bg-dark-green text-white">Login</Button>
                                </>
                            )}
                        </form>
                        {/* forgot */}
                        <form onSubmit={handleForgotPassword}>
                            {!showForgot && (
                                <>
                                    {showPhoneLoginTwo && (
                                    <div className="pb-4">
                                        <p className="pb-3">Email Address</p>
                                        <Flex className="items-center border rounded-xl px-5 py-3">
                                        <IoIosMail size={30} className="text-pale-yellow" />
                                        <Input
                                            onChange={(e)=>setforgotemail(e.target.value)}
                                            type={"email"}
                                            placeholder={"Enter your email address"}
                                            className="w-full ml-2"
                                            required
                                        />
                                        </Flex>
                                    </div>
                                    )}
                                    {/* {!showPhoneLoginTwo && (
                                    <div className="pb-4">
                                        <p className="pb-3">Phone Number</p>
                                        <Flex className="items-center border rounded-xl px-5 py-3">
                                        <MdPhone size={30} className="text-pale-yellow" />
                                        <Input
                                            onChange={(e)=>setforgotnumber(e.target.value)}
                                            type={"number"}
                                            placeholder={"Enter your phone number"}
                                            className="w-full ml-2"
                                            required
                                        />
                                        </Flex>
                                    </div>
                                    )} */}
                                    <Button type='submit' className="w-full mb-7 py-3 bg-dark-green text-white">Submit</Button>
                                </>
                            )}
                        </form>
                        {/* otp */}
                        <form onSubmit={handleVerifyToggleClick}>
                            {!showOtp && (
                                <>
                                    <Flex className='otp-container justify-around items-center my-5'>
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
                                        
                                    <Button
                                        className="w-full mb-7 py-3 bg-dark-green text-white"
                                    >
                                        Verify
                                    </Button>
                                </>
                            )}
                        </form>
                        {/* pass change */}
                        <form action="#">
                            {!showChangePassword && (
                                <>
                                    <div className="pb-4">
                                        <p className="pb-3">New Password</p>
                                        <Flex className="items-center border rounded-xl px-5 py-3">
                                            <IoIosLock size={30} className="text-pale-yellow" />
                                            <Input
                                            onChange={(e)=>setnewpassword(e.target.value)}
                                            type={"password"}
                                            placeholder={"Must be 8 charecters"}
                                            className="w-full ml-2"
                                            required
                                            />
                                        </Flex>
                                    </div>
                                    <div className="pb-4">
                                        <p className="pb-3">Confirm new Password</p>
                                        <Flex className="items-center border rounded-xl px-5 py-3">
                                            <IoIosLock size={30} className="text-pale-yellow" />
                                            <Input
                                            onChange={(e)=>setconfirmnewpassword(e.target.value)}
                                            type={"password"}
                                            placeholder={"Repeat Password"}
                                            className="w-full ml-2"
                                            required
                                            />
                                        </Flex>
                                    </div>
                                    <Button type='submit' onClick={() => handleResetToggleClick(1)} className="w-full mb-7 py-3 bg-dark-green text-white">Reset Password</Button>
                                </>
                            )}
                        </form>
                        <div>
                            {showMainDiv && (
                            <>
                                <Flex className="justify-center items-center">
                                <span className="pr-2">Login with</span>
                                {showPhoneLogin && (
                                    <Button
                                    onClick={() => handleInputToggleClick(1)}
                                    className="bg-maroon-red border-0 rounded-lg text-white px-2 py-0 cursor-pointer"
                                    >
                                    Phone Number
                                    </Button>
                                )}
                                {!showPhoneLogin && (
                                    <Button
                                    onClick={() => handleInputToggleClick(2)}
                                    className="bg-maroon-red border-0 rounded-lg text-white px-2 py-0 cursor-pointer"
                                    >
                                    Email
                                    </Button>
                                )}
                                </Flex>
                                <Flex className="items-center py-4">
                                <Bar className="w-full border-b h-1" />
                                <span className="px-2">or</span>
                                <Bar className="w-full border-b h-1" />
                                </Flex>
                                <Flex className="justify-center pb-7">
                                <Background className="p-4 border rounded-2xl mx-2">
                                    <Image src={Facebook} alt="Facebook" />
                                </Background>
                                <Background className="p-4 border rounded-2xl mx-2">
                                    <Image src={Google} alt="Google" />
                                </Background>
                                <Background className="p-4 border rounded-2xl mx-2">
                                    <Image src={Apple} alt="Apple" />
                                </Background>
                                </Flex>
                                <Button className="flex items-center w-full flex justify-center items-center bg-pale-yellow border-none py-5">
                                    <FaUser />
                                    <span className="pl-2">Login as guest</span>
                                </Button>
                            </>
                            )}
                            {/* {!showForgot && (
                            <>
                                
                                <Flex className="justify-center items-center">
                                <span className="pr-2">Reset with</span>
                                {showPhoneLogin && (
                                    <Button
                                        onClick={() => handleInputToggleClickTwo(1)}
                                        className="bg-maroon-red border-0 rounded-lg text-white px-2 py-0 cursor-pointer"
                                        >
                                        Phone Number
                                    </Button>
                                )}
                                {!showPhoneLogin && (
                                    <Button
                                        onClick={() => handleInputToggleClickTwo(2)}
                                        className="bg-maroon-red border-0 rounded-lg text-white px-2 py-0 cursor-pointer"
                                        >
                                        Email
                                    </Button>
                                )}
                                </Flex>
                            </>
                            )} */}

                            {!showForgot && (
                            <Flex className="justify-center items-center mt-5 mb-10">
                                <span>Remeber password?</span>
                                <p
                                onClick={() => handleToggleClick(2)}
                                className="pl-2 font-bold cursor-pointer"
                                >
                                Log in
                                </p>
                            </Flex>
                            )}
                            {!showOtp && (
                            <Flex className="justify-center font-semibold pb-140">
                                {!showResend ? (
                                <>
                                    <span className="pr-2">
                                    {statement
                                        ? "Send code again"
                                        : "I didn't receive a code"}
                                    </span>
                                    {`00:${countdown < 10 ? `0${countdown}` : countdown}`}
                                </>
                                ) : (
                                <>
                                    <span className="pr-2">
                                    {statement
                                        ? "Send code again"
                                        : "I didn't receive a code"}
                                    </span>
                                    {resetTimer ? (
                                    `00:${countdown < 10 ? `0${countdown}` : countdown}`
                                    ) : (
                                    <span
                                        onClick={() => handleResetTimer()}
                                        className="text-maroon-red cursor-pointer"
                                    >
                                        Resend
                                    </span>
                                    )}
                                </>
                                )}
                            </Flex>
                            )}
                        </div>
                    </div>
                </div>
                </Flex>
                {showMainDiv && (
                <Image
                    src={LoginAvater}
                    alt="LoginAvater"
                    className="absolute bottom-0 2xl:left-[220px] lg:left-[150px] md:left-[100px] w-[42%] z-50 md:block xs:hidden"
                />
                )}
                {!showMainDiv && (
                <Image
                    src={ForgotPassAvater}
                    alt="ForgotPassAvater"
                    className="absolute -bottom-[35px] left-0 w-[50%] z-50 md:block xs:hidden"
                />
            )}
        </div>
    </>
  );
};

export default Login;