import React from 'react'

const Backgound = ({children,className}) => {
  return (
    <>
    <div className={`flex items-center justify-center ${className}`}>
        {children}
    </div>
    </>

  )
}

export default Backgound