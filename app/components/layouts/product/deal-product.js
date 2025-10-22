'use client'
import React, { useState,useEffect } from 'react'
import Badge from '@/app/components/common/badge'
import PortionHead from '@/app/components/headers/portion-head'
import Flex from '@/app/components/common/flex'
import Button from '@/app/components/common/button'
import { GoHeart } from "react-icons/go";
import { GoHeartFill } from "react-icons/go";
import { useDispatch,useSelector } from 'react-redux'
import { addtocart, removefromcart } from '@/app/redux/cartSlice.js'



const DealProduct = ({ className, ProductHead, StoreHead, Price, OfferPrice ,src,bdg}) => {
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart.cartItem); // Access cart items from Redux
    const isInCart = cartItems.some((item) => item.ProductHead === ProductHead); // Check if item is in cart
    const [wished, setWished] = useState(true);
    const [addcart, setAddcart] = useState(isInCart); // Initialize based on cart state

    useEffect(() => {
        setAddcart(isInCart); // Update local state when cart changes
    }, [isInCart]);
    
    let handleCart=()=>{
        
        if(!addcart){
            dispatch(
                addtocart({
                    ProductHead,
                    StoreHead,
                    price: OfferPrice,
                    image: src,
                    quantity: 1,
                })
            );
           
        }
        else{
              dispatch(removefromcart({ProductHead}))
        }
        setAddcart(!addcart)
    } 
    
    const handleWish = () => {
        setWished(!wished)
    }


    return (
        <>
            <div className={`rounded-2xl border border-solid border-2 rounded-2xl border-darkash  transition-all duration-300 ease-in-out overflow-hidden ${addcart ? " border-maroon-red" : "hover:border-maroon-red"} ${className}`}>
                <div className='relative overflow-hidden group'>
                    <img src={src} alt="My Image" className='w-full h-[200px]' />
                    <Flex className="">
                        <Badge text={`${bdg} % OFF`} className="left-2.5 top-2.5 bg-dark-yellow" />
                        <div className='absolute bg-white h-10 w-10 top-0 right-0 rounded-full flex justify-center items-center top-2.5 right-2.5 group' onClick={handleWish}>
                            {wished ?
                                (<GoHeart className='relative text-maroon-red' />)
                                : (<GoHeartFill className='relative text-maroon-red' />)
                            }
                        </div>
                    </Flex>
                </div>
                <Flex className="justify-between flex-col m-2">
                    <Flex className="justify-between pt-2">
                        <Flex className=" flex-col">
                            <PortionHead text={ProductHead} />
                            <PortionHead text={StoreHead} className="text-10 font-medium" />
                            <Flex className="gap-x-4">
                                <del className='text-maroon-red'><p className='font-dm text-22 font-medium text-dark-green-500 '>${Price}</p></del>
                                <p className='font-dm text-22 font-semibold text-dark-green '>${OfferPrice}</p>

                            </Flex>
                        </Flex>
                        <div className='flex justify-center items-center'>
                            <Button  onClick={handleCart} className={`px-4 py-2 text-white font-semibold rounded-lg transition duration-300 ${addcart ? " bg-maroon-red hover:bg-red-600" : "bg-dark-green hover:bg-pale-yellow"
                                }`} >{addcart ? "Remove From Cart" : "Add to Cart"}</Button>
                        </div>
                    </Flex>

                </Flex>

            </div>
        </>
    )
}

export default DealProduct