"use client"

import React, { Children } from 'react'

const MidHead = ({className,children}) => {
  return (
    <>
    <h2 className={` ${className}`}>{children}</h2>
    </>
  )
}

export default MidHead