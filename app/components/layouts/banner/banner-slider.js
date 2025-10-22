"use client";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useEffect, useState } from 'react';
import axiosInstance from "@/app/auth/utils/axiosInstance";

const BannerSlider = () => {
  const settings = {
    centerMode: true,
    infinite: true,
    autoplay: true, // Enables autoplay
    autoplaySpeed: 2000,
    speed: 700,
    arrows: false,
    slidesToShow: 1, // Default slides to show
    slidesToScroll: 1,
    dots: true, // Shows dots for navigation
    responsive: [
      {
        breakpoint: 1024, // Large screens
        settings: {
          slidesToShow: 1, // Show 1 slide
        },
      },
      {
        breakpoint: 768, // Tablets
        settings: {
          slidesToShow: 1, // Show 1 slide
          centerMode: false, // Disable center mode for smaller screens
        },
      },
      {
        breakpoint: 480, // Mobile devices
        settings: {
          slidesToShow: 1, // Show 1 slide
          centerMode: false, // Disable center mode for smaller screens
        },
      },
    ],
  };

  const [mainBanner, setMainBanner] = useState([]);

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const res = await axiosInstance.get('http://localhost:3000/api/bannerads/get');
        setMainBanner(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchBanners();
  }, []);

  return (
    <>
      <div className="slider-container banner-slider z-0">
        {mainBanner.length > 1 ? (
          <Slider {...settings}>
            {mainBanner.map((banner) => (
              <div key={banner._id} className="p-4 md:p-10">
                {banner.image && <img className="w-full" src={`http://localhost:3000${banner.image}`} alt="Banner"/>}
              </div>
            ))}
          </Slider>
        ) : (
          mainBanner.map((banner) => (
            <div key={banner._id} className="p-4 md:p-10">
              <img className="w-full" src={`http://localhost:3000${banner.image}`} alt="Banner"/>
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default BannerSlider;
