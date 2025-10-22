import React from 'react'
import { FaAngleRight } from 'react-icons/fa'
const NextArrow = ({ className,onClick}) => {
    return (
      <>
      <div
      className={`${className}`} onClick={onClick}>
        <FaAngleRight/>
      </div>
      </>
    );
}

export default NextArrow