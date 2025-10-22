"use client"
import React from 'react'
import { FaAngleLeft } from 'react-icons/fa'

const PrevArrow = (props) => {
    const { className, onClick } = props;
    return (
    <>
    <div
      className={`${className}`} onClick={onClick}>
     <FaAngleLeft />

      </div>
    </>
    )
}

export default PrevArrow