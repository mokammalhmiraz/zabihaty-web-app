"use client";
import React, { useState, useEffect } from "react";
import Container from "@/app/components/common/container";
import SubHead from "@/app/components/headers/sub-head";
import Button from "@/app/components/common/button";
import Background from "@/app/components/common/background";
import Flex from "@/app/components/common/flex";
import Bar from "@/app/components/common/bar";
import PreferenceCard from "@/app/components/layouts/preference/PreferenceCard";
import { useDispatch, useSelector } from "react-redux";
import axiosInstance from "@/app/auth/utils/axiosInstance";
import {
  addtocart,
} from "@/app/redux/cartSlice";
import { FaAngleDown } from "react-icons/fa6";
import { GoHeart } from "react-icons/go";
import { GoHeartFill } from "react-icons/go";

export default function ProductDetails({ onRatingSubmit, ratingshow, params: paramsPromise }) {
  const params = React.use(paramsPromise);
  const [ProductHead, setProductHead] = useState('');
  const cartItems = useSelector((state) => state.cart.cartItem); // Access cart items from Redux
  const isInCart = cartItems.some((item) => item.ProductHead === ProductHead); // Check if item is in cart
  const [addcart, setAddcart] = useState(isInCart);
  const [OfferPrice, setOfferPrice] = useState('');
  const [MainImage, setMainImage] = useState('');
  


  let [total, setTotal] = useState(0);
  let dispatch = useDispatch();

  let cart = useSelector((state) => state.cart.cartItem);
  useEffect(() => {
    let total = 0;
    cart.map((item) => {
      total += item.price * item.quantity;
      setTotal(total);
    });
  }, [cart]);

  let handleCart = () => {
    dispatch(
      addtocart({
        id: params.butcheryid,
        ProductHead,
        price: OfferPrice,
        image: MainImage,
        quantity: 1,
        weight: selectedValueweight,
        contains: selectedValuecontains,
        preference: selectedPreference,
        packaging: selectedPackaging,
        specialDemands: specialDemands,
      })
    );
    setAddcart(true); // Ensure the button text changes to "Added to Cart"
  };

  const totalStars = 5;
  const [rating, setRating] = useState(0); // User-selected rating
  const [hover, setHover] = useState(0); // Hover state for visual feedback
  const [wished, SetWished] = useState(true);
  const handleWish = () => {
    SetWished(!wished);
  };

  // Function to handle star click
  const handleRating = (value) => {
    setRating(value);
    if (onRatingSubmit) onRatingSubmit(value);
  };

  const [isOpen1, setIsOpen1] = useState(true);
  const [isOpen2, setIsOpen2] = useState(true);
  const [isOpen3, setIsOpen3] = useState(true);
  const [isOpen4, setIsOpen4] = useState(true);
  const toggleDropdown1 = () => setIsOpen1(!isOpen1);
  const toggleDropdown2 = () => setIsOpen2(!isOpen2);
  const toggleDropdown3 = () => setIsOpen3(!isOpen3);
  const toggleDropdown4 = () => setIsOpen4(!isOpen4);

  const [count, setCount] = useState(1);
  const increment = () => setCount(count + 1);
  const decrement = () => {
    if (count > 0) setCount(count - 1);
  };

  const [selectedValueweight, setSelectedValueWeight] = useState("");
  const [selectedValuecontains, setSelectedValueContains] = useState("");
  // Handle the radio button selection
  const handleSelectionWeight = (event) => {
    setSelectedValueWeight(event.target.value);
  };
  const handleSelectionContains = (event) => {
    setSelectedValueContains(event.target.value);
  };

  const [selectedPreference, setSelectedPreference] = useState(null);
  const [selectedPackaging, setSelectedPackaging] = useState(null);
  const [specialDemands, setSpecialDemands] = useState("");

  const handlePreferenceClick = (preference) => {
    setSelectedPreference(preference.name); // Set the selected preference
  };
  const handlePackagingClick = (option) => {
    setSelectedPackaging(option.name); // Set the selected preference
  };

  let iconRed = { color: "#CA0000" };

  const [products, setProducts] = useState([]);
  const [matchedProduct, setMatchedProduct] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axiosInstance.get("http://localhost:3000/api/butchery/get-products");
        setProducts(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchProducts();
  }, []);
    useEffect(() => {
      if (products.length > 0 && params.butcheryid) {
        const matchedCategory = products.find(
          (products) => products._id === params.butcheryid
        );
        if (matchedCategory) {
          setMatchedProduct(matchedCategory); // Store the matched product in state
        } else {
          console.log("No matching product found!");
        }
      }
    }, [products, params.butcheryid]);
    useEffect(() => {
      if (matchedProduct) {
        setOfferPrice(((matchedProduct.discount_percentage / 100) * matchedProduct.original_price) - matchedProduct.original_price);
        setProductHead(matchedProduct.title);
        setMainImage(`http://localhost:3000${matchedProduct.image}`);
      }
    }, [matchedProduct]);
  return (
    <>
      {matchedProduct && (
        <div className="bg-[#E6EBE9] pt-10 pb-10">
          <Container>
            <Flex className="flex-wrap lg:flex-nowrap justify-between">
              <div className="w-full lg:w-1/2 flex justify-center items-center bg-[#FFFFFF] rounded-2xl mb-5 lg:mr-5">
                <img
                  src={`http://localhost:3000${matchedProduct.image}`}
                  alt="Product Image"
                  className="max-w-full h-auto rounded-2xl"
                />
              </div>
              <div className="w-full lg:w-1/2">
                <SubHead className="text-20 md:text-28">
                  {matchedProduct.title}
                </SubHead>
                <SubHead className="text-20 md:text-28 mt-2">
                  <span className="text-[#CA0000] pr-5">
                  ${((matchedProduct.discount_percentage/100)*matchedProduct.original_price) - matchedProduct.original_price}
                  </span>{" "}
                  <del className="text-[#77808A]">
                  ${matchedProduct.original_price}                    
                  </del>
                </SubHead>
                <p className="text-xs pt-3">{matchedProduct.Species}</p>
                <Flex className="mt-7" onClick={handleWish}>
                  <div
                    className="bg-white h-12 w-12 lg:h-16 lg:w-16 rounded-full flex justify-center items-center"
                    onClick={handleWish}
                  >
                    {wished ? (
                      <GoHeart className="text-2xl lg:text-3xl text-maroon-red" />
                    ) : (
                      <GoHeartFill className="text-2xl lg:text-3xl text-maroon-red" />
                    )}
                  </div>
                </Flex>
                <Bar className="border-b h-1 mt-5" />
                <p className="text-[#264653] pr-5 lg:pr-10 mt-5 text-sm lg:text-base">
                  {matchedProduct.description}
                </p>
              </div>
            </Flex>
            {/* -------------------------------------- ----------Preference
            Section---------- -------------------------------------- */}
            <div className="mt-10 grid md:grid-cols-2 xs:grid-cols-1 gap-5 bg-white px-5 py-8 rounded-2xl">
              <div className="">
                <div onClick={toggleDropdown1}>
                  <Background className="justify-between bg-[#EBEBEB] border-[#D0D5D3] border rounded-2xl p-3 cursor-pointer">
                    <span className="font-semibold">Cutting Preference</span>
                    <FaAngleDown />
                  </Background>
                </div>
                {isOpen1 && (
                  <div className="items grid ml:grid-cols-4 ms:grid-cols-3 xs:grid-cols-2 gap-4 mt-3">
                    {matchedProduct.cutting_preferences.map((preference, index) => (
                        <div
                        key={index}
                        className={`preference-card  ${
                          selectedPreference === preference.name ? 'border border-maroon-red rounded-lg' : ''
                        }`}
                        onClick={() => handlePreferenceClick(preference)} // Handle selection
                        >
                        <PreferenceCard
                          src={`http://localhost:3000${preference.image}`}
                          text1={preference.name}
                          text2={preference.name}
                        />
                        </div>
                      ))}
                  </div>
                )}
              </div>
              <div className="">
                <div onClick={toggleDropdown2}>
                  <Background className="justify-between bg-[#EBEBEB] border-[#D0D5D3] border rounded-2xl p-3 cursor-pointer">
                    <span className="font-semibold">Packaging Options</span>
                    <FaAngleDown />
                  </Background>
                </div>
                {isOpen2 && (
                  <div className="items grid ml:grid-cols-4 ms:grid-cols-3 xs:grid-cols-2 gap-4 mt-3">
                    {matchedProduct.packaging_options.map((option, index) => (
                          <div
                            key={index}
                            className={`preference-card ${
                              selectedPackaging === option.name ? 'border border-maroon-red rounded-lg' : ''
                            }`}
                            onClick={() => handlePackagingClick(option)} // Handle selection
                          >
                            <PreferenceCard
                              src={`http://localhost:3000${option.image}`}
                              text1={option.name}
                              text2={option.name}
                            />
                          </div>
                        ))}
                  </div>
                )}
              </div>
              <div className="">
                <div onClick={toggleDropdown3}>
                  <Background className="justify-between bg-[#EBEBEB] border-[#D0D5D3] border rounded-2xl p-3 cursor-pointer">
                    <span className="font-semibold">Available Weights</span>
                    <FaAngleDown />
                  </Background>
                </div>
                {isOpen3 && (
                  <div className="grid grid-cols-1 mt-3 bg-white p-5 pt-2 pb-2 border rounded-xl">
                    {matchedProduct.available_weights.map((weight, index) => (
                      <div
                        key={index}
                        className="flex flex-row pt-3 pb-3"
                        onClick={() =>
                          document.getElementById(`weight${index}`).click()
                        }
                      >
                        <input
                          type="radio"
                          id={`weight${index}`}
                          name="weight"
                          value={`${weight.name}Years-${weight.price}Price`}
                          checked={selectedValueweight === `${weight.name}Years-${weight.price}Price`}
                          onChange={handleSelectionWeight}
                        />
                        <div className="flex flex-row w-full justify-between pl-1">
                          <p>{weight.name}</p>
                          <p>Age: {weight.age}</p>
                          <p>Price: ${weight.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="">
                <div onClick={toggleDropdown4}>
                  <Background className="justify-between bg-[#EBEBEB] border-[#D0D5D3] border rounded-2xl p-3 cursor-pointer">
                    <span className="font-semibold">Any Special Demands</span>
                    <FaAngleDown />
                  </Background>
                </div>
                {isOpen4 && (
                  <div className="grid grid-cols-1 mt-3 bg-white p-5 pt-2 pb-2 border rounded-xl">
                  <textarea
                    rows="5"
                    className="block p-3 w-full rounded-md shadow-sm resize-none focus:outline-none "
                    placeholder="Any Special Demands"
                    value={specialDemands}
                    onChange={(e) => setSpecialDemands(e.target.value)}
                  ></textarea>
                  </div>
                )}
              </div>
            </div>
            <div className="">
            <div className="grid grid-cols-3 mt-3 bg-white p-5 pt-2 pb-2 border rounded-xl">
              {matchedProduct.contains.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-row pt-3 pb-3 justify-center items-center"
                  onClick={() =>
                    document.getElementById(`contains${index}`).click()
                  }
                >
                  <input
                    type="radio"
                    id={`contains${index}`}
                    name="contains"
                    value={item.name}
                    checked={selectedValuecontains === item.name}
                    onChange={handleSelectionContains}
                  />
                  <div className="flex flex-row justify-center items-center">
                    <p className="pl-1">{item.name}</p>
                  </div>
                </div>
              ))}
            </div>
            </div>
            {/* <div className="bg-white mt-5 py-5 px-5 rounded-2xl xs:mb-5">
              <Flex className="justify-between items-center xs:flex-col">
                <p className="text-dark-green font-bold text-20 xs:pb-5">
                  Quantity
                </p>
                <Flex className="items-center xs:pb-5">
                  <div
                    className="text-28 bg-dark-green text-white px-5 py-2 rounded-2xl cursor-pointer text-center"
                    onClick={handleDecrement}
                  >
                    -
                  </div>
                  <div className="px-5 bg-light-green p-4 rounded-2xl mx-2">
                    {count}
                  </div>
                  <div
                    className="text-28 bg-dark-green text-white px-5 py-2 rounded-2xl cursor-pointer text-center"
                    onClick={handleIncrement}
                  >
                    +
                  </div>
                </Flex>
                <p className="text-dark-green font-bold text-20">
                  Price:{" "}
                  <span className="text-maroon-red">${count * 100.5}</span>
                </p>
              </Flex>
            </div> */}
            <div className="mt-10">
              <Button
                onClick={handleCart}
                className={`w-full text-white font-semibold rounded-lg transition duration-300 ${
                  addcart ? "bg-maroon-red hover:bg-red-600 " : "bg-dark-green"
                }`}
              >
                {addcart ? "Added to Cart" : "Add to Cart"}
              </Button>
            </div>
            {/* -------------------------------------- -----------Comment
            Section------------ -------------------------------------- */}
            {/* <div className="mt-20">
              <SubHead className="text-20">Reviews & Feedbacks</SubHead>
              <Bar className="border-b-2 h-1 border-yellow w-1/6" />
              <div className="mt-10">
                <Flex className="items-start my-10">
                  <Image src={User} alt="user"/>
                  <div className="pl-10 w-full">
                    <SubHead className="mb-3">Elizabeth Norton</SubHead>
                    <Flex className="items-center">
                      <div className="flex">
                        {Array.from({ length: 5 }, (_, index) => (
                          <IoStarSharp
                            key={index}
                            size={30}
                            className={
                              index < ratingshow
                                ? "text-yellow-400"
                                : "text-gray-300"
                            }
                          />
                        ))}
                      </div>
                    </Flex>
                    <p className="mb-3">
                      Malesuada fames ac turpis egestas. Tincidunt eget nullam
                      non nisi est sit amet toe facilisis magna. Dui vivamus
                      arcu felis bibendum ut tristique et egestas quis
                    </p>
                    <Flex className="w-fill justify-between items-center xs:flex-col xs:items-start">
                      <Button>Reply</Button>
                      <span>Sept. 03, 2021 at 2.00 pm</span>
                    </Flex>
                  </div>
                </Flex>
                <Bar className="border-b h-1 mt-10" />
                <Flex className="items-start my-10 lg:pl-140">
                  <Image src={User} alt="user"/>
                  <div className="pl-10 w-full">
                    <SubHead className="mb-3">Elizabeth Norton</SubHead>
                    <Flex className="items-center">
                      <div className="flex space-x-1">
                        {Array.from({ length: 5 }, (_, index) => (
                          <IoStarSharp
                            key={index}
                            size={30}
                            className={
                              index < ratingshow
                                ? "text-yellow-400"
                                : "text-gray-300"
                            }
                          />
                        ))}
                      </div>
                    </Flex>
                    <p className="mb-3">
                      Malesuada fames ac turpis egestas. Tincidunt eget nullam
                      non nisi est sit amet toe facilisis magna. Dui vivamus
                      arcu felis bibendum ut tristique et egestas quis
                    </p>
                    <Flex className="w-fill justify-between items-center xs:flex-col xs:items-start">
                      <Button>Reply</Button>
                      <span>Sept. 03, 2021 at 2.00 pm</span>
                    </Flex>
                  </div>
                </Flex>
                <Bar className="border-b h-1 mt-10" />
              </div>
              <div className="mt-10">
                <Flex className="items-start my-10">
                  <Image src={User} alt="user"/>
                  <div className="pl-10 w-full">
                    <SubHead className="mb-3">Elizabeth Norton</SubHead>
                    <Flex className="items-center">
                      <div className="flex space-x-1">
                        {Array.from({ length: 5 }, (_, index) => (
                          <IoStarSharp
                            key={index}
                            size={30}
                            className={
                              index < ratingshow
                                ? "text-yellow-400"
                                : "text-gray-300"
                            }
                          />
                        ))}
                      </div>
                    </Flex>
                    <p className="mb-3">
                      Malesuada fames ac turpis egestas. Tincidunt eget nullam
                      non nisi est sit amet toe facilisis magna. Dui vivamus
                      arcu felis bibendum ut tristique et egestas quis
                    </p>
                    <Flex className="w-fill justify-between items-center xs:flex-col xs:items-start">
                      <Button>Reply</Button>
                      <span className="font-ash">
                        Sept. 03, 2021 at 2.00 pm
                      </span>
                    </Flex>
                  </div>
                </Flex>
                <Bar className="border-b h-1 mt-10" />
                <Flex className="items-start my-10 lg:pl-140">
                  <Image src={User} alt="user"/>
                  <div className="pl-10 w-full">
                    <SubHead className="mb-3">Elizabeth Norton</SubHead>

                    <Flex className="items-center">
                      <div className="flex space-x-1">
                        {Array.from({ length: 5 }, (_, index) => (
                          <IoStarSharp
                            key={index}
                            size={30}
                            className={
                              index < ratingshow
                                ? "text-yellow-400"
                                : "text-gray-300"
                            }
                          />
                        ))}
                      </div>
                    </Flex>
                    <p className="mb-3">
                      Malesuada fames ac turpis egestas. Tincidunt eget nullam
                      non nisi est sit amet toe facilisis magna. Dui vivamus
                      arcu felis bibendum ut tristique et egestas quis
                    </p>
                    <Flex className="w-fill justify-between items-center xs:flex-col xs:items-start">
                      <Button>Reply</Button>
                      <span>Sept. 03, 2021 at 2.00 pm</span>
                    </Flex>
                  </div>
                </Flex>
                <Bar className="border-b h-1 mt-10" />
              </div>
            </div> */}
            {/* --------------------------------------
                ------------Review Section------------
                -------------------------------------- */}
            {/* <div className="mt-10">
              <SubHead className="text-20">Leave a Review</SubHead>
              <Bar className="border-b-2 h-1 border-yellow w-1/6" />
              <Flex className="mt-10 items-center pb-2">
                <p className="font-semibold pr-5">Rate Product:</p>
                <Flex className="items-center">
                  <div className="flex items-center space-x-1">
                    {Array.from({ length: totalStars }, (_, index) => {
                      const starValue = index + 1;
                      return (
                        <button
                          key={starValue}
                          onClick={() => handleRating(starValue)}
                          onMouseEnter={() => setHover(starValue)}
                          onMouseLeave={() => setHover(0)}
                          className="focus:outline-none"
                        >
                          <IoStarSharp
                            size={30}
                            className={`transition-colors ${
                              (hover || rating) >= starValue
                                ? "text-yellow-400"
                                : "text-gray-300"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </Flex>
              </Flex>
              <p>
                Risus commodo viverra maecenas accumsan lacus vel facilisis
                volutpat est
              </p>
              <div className="mt-10">
                <textarea
                  rows="5"
                  className="block mt-5 p-4 w-full rounded-3xl shadow-sm resize-none focus:outline-none "
                  placeholder="Any Special Demands"
                ></textarea>
                <Button className="mt-5">Leave a Review</Button>
              </div>
            </div> */}
          </Container>
        </div>
      )}
    </>
  );
}
