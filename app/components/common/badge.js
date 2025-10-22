import React from 'react'

const Badge = ({className,text}) => {
  return (
    <>
    <div className={`py-2 px-8 bg-pale-yellow text-dark-green text-dm text-10 rounded-md font-bold border border-solid border-black border-1 absolute ${className}`}>{text}</div>
    </>
  )
}

export default Badge