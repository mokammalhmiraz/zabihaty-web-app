import React from 'react'

const PortionHead = ({className,text}) => {
  return (
    <>
    <h5 className={`font-dm text-base ${className}`}>{text}</h5>
    </>
  )
}

export default PortionHead