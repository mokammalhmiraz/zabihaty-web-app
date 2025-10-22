import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Products from '@/app/Layouts/products';

const ProductSlider = () => {
  const settings = {
    infinite: true,
    speed: 500,
    rtl: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    centerMode:true,
    centerPadding:'50px',
    dots: true, // Shows dots for navigation
    arrows: true, // Displays navigation arrows
    autoplay: true, // Enables autoplay
    autoplaySpeed: 700,
    //fade:true,
  }
  return (
       <>   
        <div className=' h-2/5'>
            <Slider {...settings}>
              <div className="p-2">
                <Products />
              </div>
              <div className="p-2">
              <Products />
              </div>
              <div className="p-2">
              <Products />
              </div>
              <div className="p-2">
              <Products />
              </div>      
            </Slider>
          </div>
        </>
      )
      
}

export default ProductSlider