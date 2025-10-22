import React, { Children } from 'react'

const Button = ({onClick, className,children,type}) => {
  return (
   <>
   <button type={type} onClick={onClick} className={`py-2.5 px-5 text-dm font-medium text-sm border border-solid border-dark-green rounded-2xl hover:bg-pale-yellow duration-500 ${className}`}>{children}</button>
   </>
  )
}

export default Button