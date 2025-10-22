"use client";
import React, { useState } from "react";
import Flex from "@/app/components/common/flex";
import Button from "@/app/components/common/button";
import { GoHeart } from "react-icons/go";
import { GoHeartFill } from "react-icons/go";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { addtocart, removefromcart } from "@/app/redux/cartSlice.js";
import { Provider } from "react-redux";
import store from "@/app/store.js";

const Products = ({
  src,
  className,
  ProductHead,
  StoreHead,
  OfferPrice,
  Price,
  href,
  alt,
  text,
  id,
  snap_status
}) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cartItem); // Access cart items from Redux
  const isInCart = cartItems.some((item) => item.ProductHead === ProductHead); // Check if item is in cart
  const [addcart, setAddcart] = useState(isInCart);
  let handleCart = () => {
    if (!addcart) {
      dispatch(
        addtocart({
          id: id,
          ProductHead,
          StoreHead,
          price: OfferPrice,
          image: src,
          quantity: 1,
          snap_status
        })
      );
    } else {
      dispatch(removefromcart({ ProductHead }));
    }
    setAddcart(!addcart);
  };

  const [wished, SetWished] = useState(true);
  const handleWish = () => {
    SetWished(!wished);
  };

  return (
    <Provider store={store}>
      <>
        <div key={id} style={{ boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)" }} className={`group border-2 rounded-2xl border-dark-green  transition-all duration-300 ease-in-out overflow-hidden ${addcart ? " border-maroon-red" : "hover:border-maroon-red"}  ${className}`}>
          <div className="p-4 ">
            {/* Image Section */}
            <div className="relative aspect-square mb-4">
              <Link href={href}>
                <img
                  src={src}
                  alt={alt}
                  className="w-full h-[200px] object-cover rounded-lg"
                />
              </Link>
              <Button
                size="icon"
                variant="ghost"
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={handleWish}
              >
                {wished ? (
                  <GoHeartFill className="text-maroon-red" />
                ) : (
                  <GoHeart className="text-maroon-red" />
                )}
              </Button>
            </div>

            {/* Product Details Section */}
            <div className="space-y-2">
              <Flex className='justify-between items-center'>
                <h3 className="font-semibold">{ProductHead}</h3>
                {snap_status ? (
                  <p className="text-sm text-muted-foreground bg-dark-green text-white px-2 rounded-lg">Snap</p>
                ) : (
                  // <Badge variant="destructive">Unavailable</Badge>

                  <></>
                )}
              </Flex>

              {/* Category Name */}
              <p className="text-sm text-muted-foreground">{StoreHead}</p>

              {/* Price Section */}
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-bold text-maroon-red">
                  ${OfferPrice}
                </span>
                <del className="text-sm text-muted-foreground">${Price}</del>
              </div>

              {/* Add to Cart Button */}
              <Button
                className={`w-full text-white ${addcart ? " bg-maroon-red hover:bg-red-600" : "bg-dark-green hover:bg-pale-yellow"}`}
                variant={addcart ? "destructive" : "default"}
                onClick={handleCart}
              >
                {addcart ? "Remove From Cart" : "Add to Cart"}
              </Button>
            </div>
          </div>
        </div>
      </>
    </Provider>
  );
};

export default Products;

// {addcart ? <Button onClick={handleCart} className={`w-full text-white font-semibold rounded-lg transition duration-300 bg-dark-green hover:bg-pale-yellow
//     `} >Add to Cart </Button> : <Button onClick={()=>dispatch(removefromcart(item))} className={`w-full text-white font-semibold rounded-lg transition duration-300 bg-maroon-red hover:bg-red-600`} >Added to Cart</Button>}
