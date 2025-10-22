import React from 'react'

const Circle = ({children,className}) => {
  return (
    <>
    <div className={` bg-[#003725] h-20 w-20 rounded-full flex items-center justify-center ${className}`}>
        {children}
    </div>
    </>
  )
}

export default Circle