import React from 'react'
import PortionHead from '@/app/components/headers/portion-head'
import Flex from '@/app/components/common/flex'
import Link from 'next/link'
const CategoryCard = ({image,alt,text,slug}) => {
  return (
    <>
    <Link href={`/category/${slug}`}>
      <Flex className="flex-col justify-center items-center">
            <div className='rounded-lg bg-offwhite flex justify-center items-center' >
              <img src={image} alt={alt} width={100} height={100}/>
            </div>
          <PortionHead text={text} className="text-base font-medium" />
      </Flex>
    </Link>
    </>
  )
}

export default CategoryCard