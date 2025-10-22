import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useEffect, useState } from 'react';
import axiosInstance from "@/app/auth/utils/axiosInstance";

const ProductBannerSlider = () => {
  const settings = {
    centerMode: false,
    centerPadding: "0px",
    slidesToShow: 3,
    infinite: true,
    autoplay: true, // Enables autoplay
    autoplaySpeed: 2000,
    speed: 700,
    arrows: true, // Default for large screens
    slidesToScroll: 1,
    rtl: false,
    dots: false,
    responsive: [
      {
        breakpoint: 1024, // For tablets and smaller
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          arrows: true,
        },
      },
      {
        breakpoint: 768, // For mobile devices
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          arrows: false,
        },
      },
    ],
  };

  const [recommandedImg, setRecommandedImg] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axiosInstance.get('http://localhost:3000/api/productads/getads');
        setRecommandedImg(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      <div className="slider-container">
        {recommandedImg.length > 3 ? (
          <Slider {...settings}>
            {recommandedImg.map((option) => (
              <div className="p-4" key={option._id}>
                <img className="w-full" src={`http://localhost:3000${option.image}`} alt="RecommandedImg" />
              </div>
            ))}
          </Slider>
        ) : (
          <div className="flex flex-row">
            {recommandedImg.map((option) => (
              <div className="p-4" key={option._id}>
                <img className="w-full" src={`http://localhost:3000${option.image}`} alt="RecommandedImg" />
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default ProductBannerSlider;
