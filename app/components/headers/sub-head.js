import React, { Children } from 'react'

const SubHead = ({className,children}) => {
  return (
    <>
    <h2 className={`text-dm font-bold ${className}`}>{children}</h2>
    </>
  )
}

export default SubHead