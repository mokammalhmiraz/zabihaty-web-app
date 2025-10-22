'use client'
import React, { useState, useEffect } from 'react'
import SubHead from '@/app/components/headers/sub-head'
import Button from '@/app/components/common/button'
import { useDispatch, useSelector } from 'react-redux';
import { addtoeventcart, removefromeventcart } from '@/app/redux/eventcartSlice';

const EventCart = ({ ProductHead, info, src, alt, price }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.eventcart.eventcartItem);
   console.log(cartItems) 
  const isInCart = cartItems.some((item) => item.ProductHead === ProductHead); // Check if item is in cart
  const [addcart, setAddcart] = useState(isInCart);

  useEffect(() => {
    setAddcart(isInCart);
  }, [isInCart]);

  const handleCart = () => {
    if (!addcart) {
      dispatch(
        addtoeventcart({
          ProductHead,
          price,
          image: src,
          quantity: 1,
        })
      );
    } else {
      dispatch(removefromeventcart({ ProductHead }));
    }
    setAddcart(!addcart);
  };

  return (
    <>
      <div className='rounded-2xl overflow-hidden bg-white'>
        <img className='w-full object-fit' src={src} alt={alt} style={{ height: '200px' }} />
        <div className='px-3 pb-3 pt-2'>
          <SubHead className='font-medium text-20 pb-2'>{ProductHead}</SubHead>
          <p className='text-10 pb-2'>{info}</p>
          <SubHead className='font-semibold text-20 pb-2'>${price}</SubHead>
          <Button 
            className={`bg-${addcart ? 'maroon-red' : 'dark-green'} hover:bg-${addcart ? 'dark-green' : 'maroon-red'} text-white w-full`} 
            onClick={handleCart}
          >
            {addcart ? 'Remove' : 'Add to Cart'}
          </Button>
        </div>
      </div>
    </>
  )
}

export default EventCart