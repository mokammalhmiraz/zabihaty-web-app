import React, { useState, useEffect, useContext } from "react";
import Flex from "@/app/components/common/flex";
import SubHead from "@/app/components/headers/sub-head";
import Button from "@/app/components/common/button";
import Input from "@/app/components/common/input";
import { IoIosClose } from "react-icons/io";
import { AuthContext } from "@/app/auth/context/AuthContext";
import axiosInstance from "@/app/auth/utils/axiosInstance";
import { toast } from "react-toastify";

const changepassword = ({ onClose }) => {
  const [activeStep, setActiveStep] = useState(1); // Track the active step (1 for first div, 2 for second div)
  const [activeInput, setActiveInput] = useState("email");
  const [countdown, setCountdown] = useState(10); // Timer for resend
  const [showResend, setShowResend] = useState(false);
  const [resetTimer, setResetTimer] = useState(true); // Used to reset timer
  const [statement, setStatement] = useState(true);
  const [otp, setOtp] = useState(['', '', '', '', '', '']); // Store the OTP digits
  const [email, setEmail] = useState(""); // Store the email address
  const [errorMessage, setErrorMessage] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const { verifyEmail } = useContext(AuthContext);

  // Reset Timer Handler
  const handleResetTimer = () => {
    setResetTimer(!resetTimer);
    setCountdown(10);
    setStatement(true);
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

  const handleSendEmail = async (e) => {
    console.log('Email:', email);
    e.preventDefault();
    setErrorMessage("");
    // let phone = showPhoneLogin ? "" : number;
    try {
      await verifyEmail(email); // Correctly call the login function
      // Redirect to the dashboard
    //   window.location.href = "/dashboard";
    } catch (error) {
      setErrorMessage("Login failed. Please check your credentials.");
      console.error("Login failed", error);
    }
    setActiveStep(2)
  };

  const handleVerifyToggleClick = async (e) => {
    e.preventDefault();
    console.log(otp);
    console.log(email);
      try {
        const otpCode = otp.join('');
        const response = await axiosInstance.post("http://localhost:3000/api/auth/verify-code", { 
          email: email,
          code: otpCode,
        });
        
        if (response.data.status === "verified") {
          toast.success("Verification successful! Redirecting...", {
            position: "top-left",
            autoClose: 3000,
          });
          setActiveStep(3);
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

  const handleChangePassword = async (e) => {
    e.preventDefault();
    try {
      const response = await axiosInstance.post("http://localhost:3000/api/auth/change-password", {
        oldPassword: oldPassword,
        newPassword: newPassword,
      });
      if (response.data.status === "success") {
        toast.success("Password changed successfully! Redirecting...", {
          position: "top-left",
          autoClose: 3000,
        });
        setActiveStep(4);
      } else {
        toast.error(`Password change failed: ${response.data.message}`, {
          position: "top-left",
          autoClose: 3000,
        });
      }
    } catch (error) {
      toast.error("Password change failed. Please try again.", {
        position: "top-right",
        autoClose: 3000,
      });
      console.error("Password change failed", error);
    }
  };




  // Countdown Logic
  useEffect(() => {
    let timer;
    if (activeStep === 2 && countdown > 0) {
      timer = setTimeout(() => setCountdown((prev) => prev - 1), 1000);
    } else if (countdown === 0) {
      setResetTimer(!resetTimer);
      setStatement(false);
      setShowResend(true); // Show resend option after countdown ends
    }
    return () => clearTimeout(timer); // Cleanup timer on unmount
  }, [activeStep, countdown]);

  return (
    <>
      {activeStep === 1 && (
        <form onSubmit={handleSendEmail}>
          <div className="bg-white py-5 rounded-lg w-full">
            <div className="px-5">
              <IoIosClose onClick={onClose} size={30} />
            </div>
            <div className="pt-3 px-5">
              {activeInput === "email" && (
                <div className="pb-3">
                  <p>Email Address</p>
                  <Input
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    placeholder="Enter your email address"
                    className="w-full bg-white border border-darkash p-2 rounded-lg"
                  />
                </div>
              )}
            </div>
            <Flex className="justify-center items-center px-5 mt-5">
              <Button
               type='submit'
                className="bg-dark-green text-white w-1/2"
              >
                Submit
              </Button>
            </Flex>
          </div>
        </form>
      )}

      {activeStep === 2 && (
        <form onSubmit={handleVerifyToggleClick}>
          <div className="bg-white py-5 rounded-lg w-full">
            <div className="px-5 text-center">
              <SubHead className="text-36 pb-2">Please check your email</SubHead>
              <p className="text-16">
                We’ve sent 6 digits verification code send to your{" "}
                <span className="text-maroon-red font-semibold">
                  {email}
                </span>
              </p>
            </div>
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
            <Flex className="justify-center px-5">
              <Button type='submit' className="bg-dark-green text-white w-1/2">Verify</Button>
            </Flex>
            <Flex className="justify-center font-semibold pb-20 pt-20">
              {!showResend ? (
                <>
                  <span className="pr-2">
                    {statement ? "Send code again" : "I didn't receive a code"}
                  </span>
                  {`00:${countdown < 10 ? `0${countdown}` : countdown}`}
                </>
              ) : (
                <>
                  <span className="pr-2">
                    {statement ? "Send code again" : "I didn't receive a code"}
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
          </div>
        </form>
      )}


      {activeStep === 3 && (
        <form onChange={handleChangePassword}>
          <div className="bg-white p-5 rounded-lg w-full">
            <div className="px-5 text-center">
              <SubHead className="text-36 pb-2">Change Password</SubHead>
              <p>Please type something you'll remember</p>
            </div>
            <div>
              <div className="pb-4">
                <p className="pb-3">Old Password</p>
                <Flex className="items-center border rounded-xl px-5 py-3">
                  <Input
                    onChange={(e) => setOldPassword(e.target.value)}
                    type={"password"}
                    placeholder={"Type Old Password"}
                    className="w-full ml-2"
                  />
                </Flex>
              </div>
              <div className="pb-4">
                <p className="pb-3">New Password</p>
                <Flex className="items-center border rounded-xl px-5 py-3">
                  <Input
                    onChange={(e) => setNewPassword(e.target.value)}
                    type={"password"}
                    placeholder={"Set New Password"}
                    className="w-full ml-2"
                  />
                </Flex>
              </div>
            </div>
            <Button type="submit" className='w-full mb-7 py-3 bg-dark-green text-white'>Reset Password</Button>
          </div>
        </form>
      )}
      {activeStep === 4 && (
        <div className="bg-white p-5 rounded-lg w-full">
          <div className="px-5 text-center pb-10">
            <SubHead className="text-36 pb-2">Password Changed</SubHead>
            <p>Your password has been changed succesfully</p>
          </div>
          <Button onClick={onClose} className='w-full mb-7 py-3 bg-dark-green text-white'>Back to login</Button>
        </div>
      )}
    </>
  );
};

export default changepassword;
