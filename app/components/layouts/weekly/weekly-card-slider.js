"use client";
import React, { Component }  from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import WeeklyCard from "@/app/components/layouts/weekly/weekly-card";
import { useEffect, useState } from 'react';
import axiosInstance from "@/app/auth/utils/axiosInstance";
const CategorySlider = ({ handleLoginClick }) => {
  const settings = {
    infinite: true,
    speed: 500,
    rtl: true,
    slidesToShow:1,
    slidesToScroll: 1,
    centerMode:false,
    centerPadding:'0',
    dots: false, // Shows dots for navigation
    arrows: false, // Displays navigation arrows
    NextArrow:"next",
    PrevArrow:"prev",
    autoplay: true, // Enables autoplay
    autoplaySpeed: 3000,
    //fade:true,
  }
  const [weeklyBuddleOffer, setWeeklyBuddleOffer] = useState([]);
  useEffect(() => {
    const fetchWeeklyOffers = async () => {
      try {
        const res = await axiosInstance.get('http://localhost:3000/api/weeklyoffers/get');
        setWeeklyBuddleOffer(res.data.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchWeeklyOffers();
  }, []);
  return (
       <>   
        <div className='slider-container '>
            <Slider {...settings}>
              {weeklyBuddleOffer.map((option) => (
                <div key={option._id} className="border border-solid border-2 border-maroon-red rounded-2xl overflow-hidden">
                  <WeeklyCard 
                    ProductHead={option.title} 
                    Description={option.description} 
                    image={`http://localhost:3000${option.image}`} 
                    Price={option.price} 
                    OfferPrice={option.price-(option.price * option.discountPrice / 100)} 
                    handleLoginClick={handleLoginClick}
                  />
                </div>
              ))}
            </Slider>
          </div>
        </>
      )
      
}


export default CategorySlider