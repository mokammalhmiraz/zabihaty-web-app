import React, { useState } from 'react';
import Flex from '@/app/components/common/flex';

const OTPInput = ({className}) => {
  const [otp, setOtp] = useState(['', '', '', '']); // Store the OTP digits

  // Handle input change and move to the next input field
  const handleChange = (e, index) => {
    const value = e.target.value;
    if (/[^0-9]/.test(value)) return; // Prevent non-numeric input

    // Update the OTP state
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move focus to the next input field if the current field is filled
    if (value && index < 3) {
      document.getElementById(`otp-input-${index + 1}`).focus();
    }
  };

  // Handle backspace to move focus to the previous input field
  const handleBackspace = (e, index) => {
    if (e.key === 'Backspace' && !otp[index]) {
      if (index > 0) {
        document.getElementById(`otp-input-${index - 1}`).focus();
      }
    }
  };

  return (
    <Flex className={` otp-container justify-around items-center ${className}`}>
      {otp.map((digit, index) => (
        <input
          required
          key={index}
          id={`otp-input-${index}`}
          type="text"
          value={digit}
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleBackspace(e, index)}
          maxLength="1"
          style={{
            width: '80px',
            height: '80px',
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
  );
};

export default OTPInput;
