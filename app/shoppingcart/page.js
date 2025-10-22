"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Container from "@/app/components/common/container";
import MidHead from "@/app/components/headers/mid-head";
import Flex from "@/app/components/common/flex";
import Input from "@/app/components/common/input";
import SubHead from "@/app/components/headers/sub-head";
import { FaRegTrashAlt } from "react-icons/fa";
import Button from "@/app/components/common/button";
import { RxCross2 } from "react-icons/rx";
import { FaCheck } from "react-icons/fa";
import { Select } from "@headlessui/react";
import DebitCard from '@/assets/payment/debit-card.png'
import EbtSnap from '@/assets/payment/ebt-snap.png'
import { useDispatch, useSelector } from "react-redux";
import { Increment, Decrement, removefromcart } from "@/app/redux/cartSlice";
import { IoMdClose } from "react-icons/io"
import axiosInstance from "@/app/auth/utils/axiosInstance";
import axios from "axios";
export default function ShoppingCart() {
 
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.cartItem);
  const [disabled, setDisabled] = useState(false);
  const [coupon, setCoupon] = useState(true);
  const [discount, setDiscount] = useState(0);
  const [gst, setGst] = useState(0);
  const [error, setError] = useState(false);
  const [statement, setStatement] = useState(false);
  const [subtotal, setSubTotal] = useState(0);
  const [deliveryCharge, setDeliveryCharge] = useState("delivery charge");
  const [charge, setCharge] = useState(0);
  const [deliveryTips, setDeliveryTips] = useState("delivery tips");
  const [tips, setTips] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [cod, setCod] = useState(false);
  const [onlinepay, setOnlinePay] = useState(false);
  const [note, setNote] = useState("");
  const [isPaymentVisible, setIsPaymentVisible] = useState(false);
  const [ebtvisibleSection, setEbtVisibleSection] = useState(null);
  const [cardvisibleSection, setCardVisibleSection] = useState(null);
  const [cardNumber, setCardNumber] = useState("");
  const [cardDate, setCardDate] = useState("");
  const [cardCC, setCardCC] = useState("");
  const [cardPin, setCardPin] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [payWith, setPayWith] = useState("");
  const [address, setAddress] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  // console.log(user._id);
  const handleToggle = (section) => {
      setVisibleSection((prevSection) => {
        if (prevSection === section) {
          setCardNumber("");
          setCardDate("");
          setCardCC("");
          setCardPin("");
          setMonth("");
          setYear("");
          return null;
        } else {
          return section;
        }
      });
  };
  const handleTip = (e) => {
    const selectedValue = e.target.value;
    setDeliveryTips(selectedValue);
    setTips(Number(selectedValue));
  };
  const handlePaymentMethod = (e) => {
    const selectedValue = e.target.value;

    if (selectedValue === "cashondelivery") {
      setCod(true);
      setOnlinePay(false);
    } else if (selectedValue === "onlinepay") {
      setOnlinePay(true);
      setCod(false);
    } else {
      setCod(false);
      setOnlinePay(false);
    }
  };
  const storedUser = localStorage.getItem("user");
    console.log(JSON.parse(storedUser));
  
  const handleCharge = (e) => {
    const selectedValue = e.target.value;
    setDeliveryCharge(selectedValue);
    setCharge(
      selectedValue === "1 day"
        ? 80
        : selectedValue === "2 days"
        ? 80
        : selectedValue === "Instant"
        ? 80
        : 0
    );
  };
  const [promoCodes, setPromoCodes] = useState([]);

  useEffect(() => {
    if (cart.length === 0) {
      setSubTotal(0);
      setGst(0);
      setTotalPrice(0);
    } else {
      const cartTotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      );
      setSubTotal(cartTotal.toFixed(2));
      const calculatedGst = (cartTotal * 0.15).toFixed(2);
      setGst(calculatedGst);
      setTotalPrice((cartTotal + parseFloat(calculatedGst) + charge + tips - discount).toFixed(2));
    }
  }, [cart, charge, tips, discount]);

  

  const changeCoupon = (e) => {
    setCoupon(e.target.value);
  };

  const handleCoupon = () => {
    const matchedCode = promoCodes.find((code) => code.code === coupon);
    if (matchedCode) {
      const discountValue = ((subtotal * matchedCode.discount) / 100) > matchedCode.limit ? matchedCode.limit : ((subtotal * matchedCode.discount) / 100); // Calculate discount as a percentage of subtotal
      setDiscount(discountValue);
      setStatement(false);
    } else {
      setDiscount(0);
      setStatement(true);
    }
    setDisabled(!disabled);
    setError(!error);
  };

  const handleIncrement = (item) => dispatch(Increment(item));

  const handlePaymentInformation = (e) => {
    setIsPaymentVisible(true);
  };
  const closePopup = () => {
    setIsPaymentVisible(false);
  };
  const order_price = {
    total_price: totalPrice,
    delivery_option: deliveryCharge,
    tips: tips,
    coupon: coupon,
    actual_price: subtotal,
    discount: discount
  };
  const orderData = {
    note,
    cart,
    subtotal,
    charge,
    discount,
    gst,
    tips,
    totalPrice,
    deliveryCharge,
    paymentMethod: cod ? "cash on delivery" : "credit card",
    order_status: "pending",
    order_progress: "order placed",
    address,
  };
  useEffect(() => {
    if (cardDate) {
      setMonth(cardDate.split("-")[1]);
      setYear(cardDate.split("-")[0].slice(-2));
    }
  }, [cardDate]);
  

  const handleCardPayment = () => {
    setPayWith("card");
    setCardVisibleSection("card");
    setEbtVisibleSection(null);
    setCardNumber("");
    setCardDate("");
    setCardCC("");
    setCardPin("");
    setMonth("");
    setYear("");
  };

  const handleEbtPayment = () => {
    setPayWith("ebt");
    setEbtVisibleSection("ebt");
    setCardVisibleSection(null);
    setCardNumber("");
    setCardDate("");
    setCardCC("");
    setCardPin("");
    setMonth("");
    setYear("");
  };

  const handleCheckoutonline = async () => {

    const payload = {
      cardNumber,
      month,
      year,
      totalPrice,
      cardCC,
      cardPin,
      user_id: user._id || "NA",
      name: user.username || "NA",
      email: user.email || "NA",
      payWith, //it should be card or ebt
      note,
      cart,
      order_price,
      charge,
      gst,
      paymentMethod: cod ? "cash on delivery" : "online Payment",
      order_status: "pending",
      order_progress: "order placed",
      address,
    };

    const allItemsSnapStatus = cart.every(item => item.snap_status === cart[0].snap_status);

    if (!allItemsSnapStatus) {
      alert("All cart items must have the same snap status .");
      return;
    }
    else if (allItemsSnapStatus) {
      try {
        const response = await axiosInstance.post("http://localhost:3000/api/payment/ebtstamp", {
            cardNumber: cardNumber,
            totalPrice: totalPrice-gst,
            cardPin: cardPin,
            user_id: user._id,
            name: user.username,
            email: user.email,
            payWith: payWith,
            products: cart.map((item) => ({
              product_id: item.id,
              name: item.ProductHead,
              image: item.image,
              quantity: item.quantity,
              price: item.price,
            })),
            order_status: "pending",
            paymentMethod: cod ? "cash on delivery" : "online Payment",
            order_progress: "order placed",
            order_price: {
              total_price: totalPrice,
              delivery_option: deliveryCharge,
              gst: gst,
              discount: discount,
              tips: tips,
              coupon: coupon,
              actual_price: subtotal,
            },
            cutting_preferences: cart.map((cutting) => ({
              name: cutting.preference,
            })),
            packaging_options: cart.map((packaging) => ({
              name: packaging.packaging,
            })),
            contains: cart.map((contains) => ({
              name: contains.contains,
            })),
            available_weights: cart.map((weights) => ({
              weight: weights.weight,
            })),
            address: address,
            notes: note,
            
          }
        );
        window.location.reload();
      } catch (error) {
        console.error("Error creating order:", error);
      }
    }
    else{

      try {
        const response = await axiosInstance.post("http://localhost:3000/api/payment/credit-debit", {
            cardNumber: cardNumber,
            month: month,
            year: year,
            totalPrice: totalPrice,
            cardCC: cardCC,
            user_id: user._id,
            name: user.username,
            email: user.email,
            payWith: payWith,
            products: cart.map((item) => ({
              product_id: item.id,
              name: item.ProductHead,
              image: item.image,
              quantity: item.quantity,
              price: item.price,
            })),
            order_status: "pending",
            paymentMethod: cod ? "cash on delivery" : "online Payment",
            order_progress: "order placed",
            order_price: {
              total_price: totalPrice,
              delivery_option: deliveryCharge,
              gst: gst,
              discount: discount,
              tips: tips,
              coupon: coupon,
              actual_price: subtotal,
            },
            cutting_preferences: cart.map((cutting) => ({
              name: cutting.preference,
            })),
            packaging_options: cart.map((packaging) => ({
              name: packaging.packaging,
            })),
            contains: cart.map((contains) => ({
              name: contains.contains,
            })),
            available_weights: cart.map((weights) => ({
              weight: weights.weight,
            })),
            address: address,
            notes: note,
          }
        );
        window.location.reload();
      } catch (error) {
        console.error("Error creating order:", error);
      }
    }
    
  };

  
  const handleCheckoutcod = async () => {
    try {
      const response = await axios.post("http://localhost:3000/api/order/create-order", {
          user_id: user._id,
          products: cart.map((item) => ({
            product_id: item.id,
            name: item.ProductHead,
            image: item.image,
            quantity: item.quantity,
            price: item.price,
          })),
          order_status: "pending",
          payment_method: cod ? "cash on delivery" : "credit card",
          order_progress: "order placed",
          order_price: {
            total_price: totalPrice,
            delivery_option: deliveryCharge,
            gst: gst,
            discount: discount,
            tips: tips,
            coupon: coupon,
            actual_price: subtotal,
          },
          cutting_preferences: cart.map((cutting) => ({
            name: cutting.preference,
          })),
          packaging_options: cart.map((packaging) => ({
            name: packaging.packaging,
          })),
          contains: cart.map((contains) => ({
            name: contains.contains,
          })),
          available_weights: cart.map((weights) => ({
            weight: weights.weight,
          })),
          address: address,
          notes: note,
          
        }
      );
      window.location.reload();
    } catch (error) {
      console.error("Error creating order:", error);
    }
  };
  useEffect(() => {
    const fetchPromoCodes = async () => {
      try {
        const res = await axiosInstance.get("http://localhost:3000/api/promocodes/get");
        const filteredPromoCode = res.data.filter(promocodes => promocodes.status === true);
        setPromoCodes(filteredPromoCode);
      } catch (err) {
        console.log(err);
      }
    };
    fetchPromoCodes();
  }, []);
  return (
    <Container>
      {isPaymentVisible && (
          <>
              <div className='fixed inset-0 z-50 flex justify-center items-center overflow-hidden backdrop-blur'>
                  <div className='w-full h-full bg-darkash bg-opacity-40 absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 overflow-hidden'>
                      <div className='w-[50%] mx-auto pt-[45%] -translate-y-1/2'>
                      <div className='bg-white rounded-2xl p-10'>
                        <IoMdClose size={25} onClick={closePopup}/>
                        <SubHead className='text-center text-dark-green text-30 pb-10'>Choose payment methods</SubHead>
                        <Flex className='bg-ash py-8 px-10 rounded-2xl flex-col'>
                            <div className='bg-white w-full py-4 px-3 rounded-2xl mb-5'>
                                {cardvisibleSection !== "card" && (
                                    <div onClick={handleCardPayment}>
                                        <Flex className='items-center card cursor-pointer'>
                                            <Image src={DebitCard} alt='DebitCard'/>
                                            <div className='pl-2'>
                                                <SubHead className='font-medium'>Card</SubHead>
                                                <p className='text-ash-black'>It will takes several minutes</p>
                                            </div>
                                        </Flex>
                                    </div>
                                )}
                                {cardvisibleSection === "card" && (
                                    <div className='info pt-2'>
                                        <SubHead className='font-medium pb-5'>Card</SubHead>
                                        <Input onChange={(e) => setCardNumber(e.target.value)} type='Number' placeholder='Card Number' className='rounded-2xl py-3 px-5 bg-ash text-dark appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance]:textfield w-full'/>
                                        <Flex className='pt-4'>
                                            <Input onChange={(e) => setCardDate(e.target.value)} type='month' placeholder='Expired Date' className='rounded-2xl mr-2 py-3 px-5 bg-ash text-dark w-full'/>
                                            <Input onChange={(e) => setCardCC(e.target.value)} type='number' placeholder='CC' className='rounded-2xl ml-2 py-3 px-5 bg-ash text-dark appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance]:textfield w-full'/>
                                        </Flex>
                                    </div>
                                )}
                            </div>
                            <div className='bg-white w-full py-4 px-3 rounded-2xl mb-5'>
                                {ebtvisibleSection !== "ebt" && (
                                    <div onClick={handleEbtPayment}>
                                        <Flex className='items-center card cursor-pointer'>
                                            <Image src={EbtSnap} alt='EbtSnap'/>
                                            <div className='pl-2'>
                                                <SubHead className='font-medium'>EBT SNAP</SubHead>
                                            </div>
                                        </Flex>
                                    </div>
                                )}
                                {ebtvisibleSection === "ebt" && (
                                    <div className='info pt-2'>
                                        <SubHead className='font-medium pb-5'>EBT SNAP</SubHead>
                                        <Input onChange={(e) => setCardNumber(e.target.value)} type='Number' placeholder='Card Number' className='rounded-2xl py-3 px-5 bg-ash text-dark appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance]:textfield w-full'/>
                                        <Flex className='pt-4'>
                                            <Input onChange={(e) => setCardPin(e.target.value)} type='password' placeholder='Pin Number' className='rounded-2xl py-3 px-5 bg-ash text-dark appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance]:textfield w-full'/>
                                        </Flex>
                                    </div>
                                )}
                            </div>
                        </Flex>
                        <Flex className='justify-center pt-5'>
                            <Button onClick={closePopup} className='bg-maroon-red text-white px-100 py-5 mr-2'>Cancel</Button>
                            <Button onClick={handleCheckoutonline} className='bg-dark-green text-white px-100 py-5 ml-2'>Make Payment</Button>
                        </Flex>
                    </div>
                      </div>
                  </div>
              </div>
          </>
      )}
      <Flex className="flex-wrap lg:flex-nowrap gap-8 py-10">
        <Flex className="w-full lg:w-8/12 flex-col py-5">
          <div className="bg-white w-full rounded-2xl">
            <MidHead className="font-bold text-2xl lg:text-3xl text-dark-green underline underline-offset-[12px] decoration-[3px] leading-4 py-8 px-4">
              Shopping Cart
            </MidHead>
            <div className="bg-ash m-2 rounded-xl gap-y-4">
              {cart.length > 0 ? (
                cart.map((item, index) => (
                  <Flex
                    key={index}
                    className="flex-col sm:flex-row bg-pale-green rounded-xl m-4 my-5"
                  >
                    <Flex className="bg-white rounded-l-xl h-[160px] w-full sm:w-2/6">
                      <img
                        src={item.image}
                        className="rounded-l-xl object-contain"
                        alt="cart"
                      />
                    </Flex>
                    <Flex className="flex-col w-full sm:w-4/6 h-[160px] rounded-r-xl">
                      <Flex className="flex-col justify-between items-start p-4">
                        <MidHead className="font-semibold text-dark-green text-xl lg:text-3xl">
                          {item.ProductHead}
                        </MidHead>
                        {item.snap_status ? (
                          <p className="text-sm text-muted-foreground bg-dark-green text-white px-2 rounded-lg inline-block">Snap</p>
                          ) : (
                            // <Badge variant="destructive">Unavailable</Badge>

                            <></>
                        )}
                      </Flex>
                      <Flex className="justify-between items-end px-4">
                        <div className="font-semibold text-dark-green text-lg lg:text-2xl">
                          ${item.quantity * item.price}
                        </div>
                        <Flex className="items-center">
                          <div
                            className="text-sm lg:text-22 bg-dark-green text-white px-4 py-2 rounded-2xl cursor-pointer text-center"
                            onClick={() => dispatch(Decrement(item))}
                          >
                            -
                          </div>
                          <div className="text-sm lg:text-22 bg-light-green py-2 px-4 rounded-2xl mx-2">
                            {item.quantity}
                          </div>
                          <div
                            className="text-sm lg:text-22 bg-dark-green text-white px-4 py-2 rounded-2xl cursor-pointer text-center"
                            onClick={() => handleIncrement(item)}
                          >
                            +
                          </div>
                          <div
                            className="text-sm lg:text-22 bg-maroon-red text-white mx-2 px-4 py-2 rounded-full cursor-pointer text-center"
                            onClick={() => dispatch(removefromcart(item))}
                          >
                            <FaRegTrashAlt />
                          </div>
                        </Flex>
                      </Flex>
                    </Flex>
                  </Flex>
                ))
              ) : (
                <div className="text-lg lg:text-8xl font-semibold text-dark-green py-8 text-center my-12">
                  Cart is Empty!
                </div>
              )}
            </div>
          </div>
        </Flex>
        <Flex className="w-full lg:w-4/12">
          <Flex className="flex-col w-full bg-white rounded-2xl px-4 py-4 gap-y-6">
            <textarea
              onChange={(e) => setAddress(e.target.value)}
              className="w-full h-[100px] placeholder:text-md placeholder:text-dark-green placeholder:p-2 resize-none focus:outline-none border border-ash"
              placeholder="Address"
            ></textarea>
            {/* Coupon Input */}
            <div className="flex">
              <input
                type="text"
                onChange={changeCoupon}
                className={`font-medium text-dark-green placeholder:text-dark-green w-full rounded-l-xl py-4 pl-5 ${
                  disabled ? "bg-pale-green" : "bg-ash"
                }`}
                disabled={disabled}
                placeholder="Add coupons for discount"
              />
              <button
                onClick={handleCoupon}
                className={`rounded-r-xl text-lg lg:text-2xl duration-700 font-bold text-white py-5 px-5 ${
                  disabled
                    ? "bg-maroon-red hover:bg-red-600"
                    : "bg-dark-green hover:bg-pale-yellow"
                }`}
              >
                {disabled ? <RxCross2 /> : <FaCheck />}
              </button>
            </div>
            {error && (
              <p
                className={`text-lg p-2 ${
                  statement ? "text-maroon-red" : "text-dark-green"
                }`}
              >
                {statement ? "Wrong Coupon code" : "Coupon applied"}
              </p>
            )}

            {/* Delivery Options */}
            <Select
              onClick={handleCharge}
              name="delivery"
              className="px-4 w-full rounded-xl bg-pale-green text-dark-green text-lg focus:outline-none font-semibold py-4"
              required
            >
              <option value="">Delivery Option</option>
              <option value="1 day">1 Day</option>
              <option value="2 days">2 Days</option>
              <option value="Instant">Instant</option>
            </Select>

            {/* Delivery Tips */}
            <Select
              name="delivery"
              onChange={handleTip}
              className="px-4 w-full rounded-xl bg-pale-green text-dark-green text-lg focus:outline-none font-semibold py-4"
              required
            >
              <option value="">Delivery Tips</option>
              <option value="0">$0</option>
              <option value="5">$5</option>
              <option value="10">$10</option>
              <option value="15">$15</option>
            </Select>
            <p className="text-lg p-2 text-dark-green">
              Your delivery person keeps 100% of the tips
            </p>
            <Select
              name="delivery"
              onChange={handlePaymentMethod}
              className="px-4 w-full rounded-xl bg-pale-green text-dark-green text-lg focus:outline-none font-semibold py-4"
              required
            >
              <option value="">Payment Method</option>
              <option value="cashondelivery">Cash On Delivery</option>
              <option value="onlinepay">Online Payment</option>
            </Select>
            {/* Price Summary */}
            <div className="text-dark-green text-lg font-medium gap-y-8">
              <Flex className="justify-between">
                <p>Sub Total</p>
                <p>${subtotal}</p>
              </Flex>
              <Flex className="justify-between">
                <p>Delivery Charges</p>
                <p>${charge}</p>
              </Flex>
              <Flex className="justify-between">
                <p>Discount</p>
                <p>${discount}</p>
              </Flex>
              <Flex className="justify-between">
                <p>GST</p>
                <p>${gst}</p>
              </Flex>
              <Flex className="justify-between">
                <p>Delivery Tips</p>
                <p>${tips}</p>
              </Flex>
              <Flex className="justify-between text-maroon-red text-lg lg:text-2xl font-semibold">
                <p>Total Price</p>
                <p>${totalPrice}</p>
              </Flex>
            </div>

            {/* Note Input */}

            <textarea
              className="w-full h-[160px] placeholder:text-md placeholder:text-ash placeholder:p-2 resize-none focus:outline-none border border-ash"
              placeholder="Add a note to your order"
              onChange={(e) => setNote(e.target.value)}
            ></textarea>

            {/* Confirm Order Button */}
            {cod && (
              <Button className="w-full rounded-md" onClick={handleCheckoutcod}>
                Confirm The Order
              </Button>
            )}
            {onlinepay && (
              <Button
                className="w-full rounded-md"
                onClick={handlePaymentInformation}
              >
                Pay Online
              </Button>
            )}
          </Flex>
        </Flex>
      </Flex>
    </Container>
  );
}
