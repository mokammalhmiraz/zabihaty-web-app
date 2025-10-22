import React from 'react'
import SubHead from '@/app/components/headers/sub-head'
import Flex from '@/app/components/common/flex'
import Background from '@/app/components/common/background'
import { TbLocation } from "react-icons/tb"


const Ordercard = ({children}) => {
  return (
    <>
        <div className='w-full p-10 bg-ash rounded-2xl'>
            <p className='text-darkash'>Order Number</p>
            <SubHead className='text-dark-green text-18'>VUA-1450-2764-3804-9868-082</SubHead>
            <Flex className='justify-between items-center pt-5'>
                <p className='text-darkash'>Order Status</p>
                <SubHead className='text-pale-yellow'>On Process</SubHead>
            </Flex>
            <Flex className='justify-between items-center pt-5'>
                <p className='text-darkash'>Total Price</p>
                <SubHead className='text-dark-green text-18 font-bold'>$800.56</SubHead>
            </Flex>
            <Flex className='justify-between items-center pt-8'>
                <Background className='bg-[#FFF0EA] p-5 rounded-full text-[#EE4A02]'>
                    <TbLocation/>
                </Background>
                <div className='text-right'>
                    <SubHead className='text-dark-green font-normal text-18'>Jl. H. Agus Salim No.45</SubHead>
                    <p className='text-darkash'>Jl. H. Agus Salim No.45, rt 01/02, kec.Menteng...</p>
                </div>
            </Flex>
            {children}
        </div>
    </>
  )
}

export default Ordercard