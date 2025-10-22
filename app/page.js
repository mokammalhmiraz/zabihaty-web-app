"use client"
import React from "react";
import { useEffect, useState } from "react";
import Container from "@/app/components/common/container"
import BannerSlider from "@/app/components/layouts/banner/banner-slider"
import CategorySlider from "@/app/components/layouts/category/category-slider"
import MidHead from "@/app/components/headers/mid-head"
import Flex from "@/app/components/common/flex"
import WeeklyCardSlider from "@/app/components/layouts/weekly/weekly-card-slider"
import ProductBannerSlider from "@/app/components/layouts/banner/product-banner-slider"
import SubHead from "@/app/components/headers/sub-head"
import PortionHead from "@/app/components/headers/portion-head"
import DealProduct from "@/app/components/layouts/product/deal-product"
import { LuTruck } from "react-icons/lu";
import { FaRegClock } from "react-icons/fa6";
import { RiSeedlingLine } from "react-icons/ri";
import axiosInstance from "@/app/auth/utils/axiosInstance";


export default function home() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [products, setProducts] = useState([]);

  // Helper function to calculate the start of the cycle (nearest January 1st)
  const getCycleStart = () => {
    const now = new Date();
    const yearStart = new Date(now.getFullYear(), 0, 1).getTime(); // January 1st of the current year
    const millisecondsInCycle = 7 * 24 * 60 * 60 * 1000; // 7 days in milliseconds

    // Calculate the start of the current 7-day cycle
    const cyclesSinceYearStart = Math.floor((now.getTime() - yearStart) / millisecondsInCycle);
    return yearStart + cyclesSinceYearStart * millisecondsInCycle;
  };

  // Function to calculate the remaining time
  const calculateTimeLeft = () => {
    const now = new Date().getTime();
    const cycleStart = getCycleStart();
    const cycleEnd = cycleStart + 7 * 24 * 60 * 60 * 1000; // End of the 7-day cycle

    if (now < cycleEnd) {
      const difference = cycleEnd - now;
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return null; // No time left, cycle will restart
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  // Update the timer every second
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axiosInstance.get("http://localhost:3000/api/product/get-products");
        const filteredProducts = res.data.filter(product => {
          const hasDiscount = (product.original_price-((product.discount_percentage/100)*product.original_price)) < product.original_price;
          const createdWithin7Days = (new Date() - new Date(product.created_at)) / (1000 * 60 * 60 * 24) < 7;
          return hasDiscount && createdWithin7Days;
        });
        setProducts(filteredProducts);
      } catch (err) {
        console.log(err);
      }
    };

    fetchProducts();
  }, []);
  return (
    <>
      <Container>
        {/* Banner Section */}
        <div className="my-8">
          <BannerSlider />
        </div>

        {/* Category Section */}
        <MidHead className="text-xl sm:text-2xl my-4">
          Shop by <span className="text-dark-green font-bold">Category</span>
        </MidHead>
        <div className="mt-8 py-6 bg-white rounded-3xl">
          <CategorySlider />
        </div>

        {/* Weekly Deals and Information */}
        <div className="my-12">
          <Flex className="flex flex-col lg:flex-row justify-between gap-8">
            <div className="lg:w-2/5   ">
              <WeeklyCardSlider />
            </div>

            {/* Information Section */}
            <Flex className="lg:w-2/5 flex flex-col py-10 text-center text-dark-green gap-y-7">
              <SubHead className="font-bold text-2xl sm:text-3xl">
                Best Sellers This Week
              </SubHead>
              <p className="text-sm sm:text-base">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aspernatur quos nemo facere sunt voluptatem animi ea quibusdam aliquam blanditiis harum?
              </p>

              {/* Features */}
              {[{
                Icon: LuTruck,
                title: "Fast Delivery",
                desc: "Instant Delivery, 2/3 days Delivery Available"
              }, {
                Icon: FaRegClock,
                title: "Opening Hours",
                desc: "Monday to Friday 9:00 AM to 9:00 PM"
              }, {
                Icon: RiSeedlingLine,
                title: "Eco-Friendly Packaging",
                desc: "Sustainable materials"
              }].map((item, idx) => (
                <Flex
                  key={idx}
                  className="flex flex-row justify-center items-center bg-white text-center px-4 py-8 rounded-xl"
                >
                  <div className="w-1/5 border-r-2 h-full flex justify-center items-center">
                    <item.Icon className="text-3xl sm:text-4xl" />
                  </div>
                  <div className="w-4/5 flex flex-col justify-between px-4">
                    <PortionHead className="text-lg sm:text-xl font-semibold" text={item.title} />
                    <p className="text-sm sm:text-base">{item.desc}</p>
                  </div>
                </Flex>
              ))}
            </Flex>
          </Flex>
        </div>

        {/* Recommended Products */}
        <div className="py-5">
          <MidHead className="text-lg sm:text-2xl font-bold underline underline-offset-4 leading-4">
            Recommended Products
          </MidHead>
          <div className="py-5">
            <ProductBannerSlider />
          </div>
        </div>

        {/* Deals of the Week */}
        <div className="">
          <Flex className="flex flex-col sm:flex-row justify-between text-dark-green tracking-widest">
            <MidHead className="text-lg sm:text-2xl font-bold underline underline-offset-4 leading-4">
              Deals of The Week
            </MidHead>
            {/* <div className="bg-pale-yellow text-sm sm:text-lg py-2 px-4 font-bold leading-4 rounded-lg sm:mt-0 xs:mt-5">
              6:12:14:00
            </div> */}
            <div className="bg-pale-yellow text-sm sm:text-lg py-2 px-4 font-bold leading-4 rounded-lg sm:mt-0 xs:mt-5">
              {timeLeft ? (
                <div>
                  <p>
                    {timeLeft.days}:{timeLeft.hours}:{timeLeft.minutes}:{timeLeft.seconds}
                  </p>
                </div>
              ) : (
                <h1>Time's Up!</h1>
              )}
            </div>
          </Flex>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 my-12">
            {products.map((product) => (
              <div key={product._id} className="rounded-2xl" style={{ boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)" }}>
                <DealProduct
                  src={`http://localhost:3000${product.image}`}
                  StoreHead={product.category}
                  bdg={product.discount_percentage}
                  ProductHead={product.title}
                  Price={product.original_price}
                  OfferPrice={product.original_price-((product.discount_percentage/100)*product.original_price)}
                  className=""
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </>
  );
}
