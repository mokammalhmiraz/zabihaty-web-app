import React, { Component }  from "react";
import '@/app/globals.css'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Subcategorycard from '@/app/components/layouts/sub-category/sub-category-card'
import NextArrow from "@/app/components/navigation/next-arrow";
import PrevArrow from "@/app/components/navigation/prev-arrow";
const SubCategorySlider = ({key,href,src,alt,text}) => {
  const settings = {
    infinite: true,
    speed: 500,
    rtl: false,
    slidesToShow: 7,
    slidesToScroll: 1,
    centerMode:false,
    centerPadding:'10px',
    dots: false, // Shows dots for navigation
    // arrows:true,
    nextArrow: <NextArrow/>,
    prevArrow: <PrevArrow/>,
    autoplay: true, // Enables autoplay
    autoplaySpeed: 3000,
    //fade:true,
  }
  return (
    <>
        <div className='slider-container'>
            <Slider {...settings}>
            <div key={key} className="">
                <Subcategorycard href={href} src={src} alt={alt} text={text}/>              
            </div>
            </Slider>
          </div>
         
        </>
      )
      
}


export default SubCategorySlider