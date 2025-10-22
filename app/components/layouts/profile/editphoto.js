import React from 'react'
import Flex from '@/app/components/common/flex'
import Button from '@/app/components/common/button'

const editphoto = ({onClose}) => {
  return (
    <>
        <div className='bg-white py-5 rounded-lg w-full'>
            <div className='px-5 pb-10'>
                <p className='text-25 text-center'>
                    Do you want to change your profile photo?
                </p>
            </div>
            <Flex className='justify-center items-center px-5'>
                <Button onClick={onClose} className='bg-ash'>
                    Cancel
                </Button>
                <Button className='bg-dark-green text-white ml-3'>
                    Save Update
                </Button>
            </Flex>
        </div>
    </>
  )
}

export default editphoto