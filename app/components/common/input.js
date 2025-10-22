import React from 'react'

const Input = ({title,type,placeholder,className,required,onChange}) => {
  return (
   <>
      <h1 className='font-bold font-dm text-base'>{title}</h1>
      <input onChange={onChange} className={`appearance-none placeholder:font-normal placeholder:font-dm placeholder:text-sm focus:outline-none focus:ring-0 ${className}`} required={required} placeholder={placeholder} type={type}/>
     </>
  )
}

export default Input