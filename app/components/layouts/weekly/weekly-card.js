'use client';
import React, { useState, useEffect } from 'react';
import Flex from '@/app/components/common/flex';
import Button from '@/app/components/common/button';
import SubHead from '@/app/components/headers/sub-head';
import { useDispatch, useSelector } from 'react-redux';
import { addtocart, removefromcart } from '@/app/redux/cartSlice.js';

const WeeklyCard = ({ className, Price, OfferPrice, image, ProductHead, Description, id ,handleLoginClick }) => {
    const user = JSON.parse(localStorage.getItem("user"));
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart.cartItem); // Access cart items from Redux
    const isInCart = cartItems.some((item) => item.ProductHead === ProductHead); // Check if item is in cart
    const [addcart, setAddcart] = useState(isInCart);

    useEffect(() => {
        setAddcart(isInCart);
    }, [isInCart]);

    // const handleCart = () => {
    //     if (!addcart) {
    //         dispatch(
    //             addtocart({
    //                 id: id,
    //                 ProductHead,
    //                 price: OfferPrice,
    //                 image,
    //                 quantity: 1,
    //             })
    //         );
    //     } else {
    //         dispatch(removefromcart({ ProductHead }));
    //     }
    //     setAddcart(!addcart);
    // };

    const handleCart = () => {
        if (!user) {
            // Show login form popup
            alert("Please log in to add items to the cart.");
            return;
        }

        if (!addcart) {
            dispatch(
                addtocart({
                    id: id,
                    ProductHead,
                    price: OfferPrice,
                    image,
                    quantity: 1,
                })
            );
        } else {
            dispatch(removefromcart({ ProductHead }));
        }
        setAddcart(!addcart);
    };

    return (
        <div key={id} className={`py-8 bg-white my-auto ${className}`}>
            <Flex className="flex-col justify-center items-center">
                <SubHead className="text-xl pb-7 font-bold">This Week's Hot Offer</SubHead>
                <div className='relative overflow-hidden group'>
                    <img src={image} alt="My Image" className='w-full object-contain' />
                </div>
                <SubHead className="text-22 py-7 font-bold text-dark-green">{ProductHead}</SubHead>
                <div>
                    <Flex className="gap-x-8 justify-center items-center">
                        <p className='font-dm text-2xl font-bold text-maroon-red '>{OfferPrice}</p>
                        <del className='font-dm text-2xl font-bold text-dark-green-500 '>
                            {Price}
                        </del>
                    </Flex>
                    <div className='m-8 text-center'>
                        <p>{Description}</p>
                    </div>
                </div>
                <Button onClick={user ? handleCart : handleLoginClick} className={`w-5/6 text-white ${addcart ? "bg-maroon-red hover:bg-red-600" :  "bg-dark-green hover:bg-pale-yellow"}`}>
                    {addcart ? "Added to Cart" : "Add to Cart"}
                </Button>
            </Flex>
        </div>
    );
};

export default WeeklyCard;