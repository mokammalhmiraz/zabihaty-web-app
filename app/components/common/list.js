import React from 'react'

const List = ({text,className}) => {
  return (
    <li className={`flex justify-between ${className}`}>{text}</li>
  )
}

export default List