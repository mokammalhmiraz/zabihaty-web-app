import React from "react";
import { useEffect,useState } from "react";
import '@/app/globals.css';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import CategoryCard from "@/app/components/layouts/category/category-card";
import NextArrow from "@/app/components/navigation/next-arrow";
import PrevArrow from "@/app/components/navigation/prev-arrow";
import axiosInstance from "@/app/auth/utils/axiosInstance";

const CategorySlider = () => {
  const settings = {
    infinite: true,
    speed: 500,
    rtl: false,
    slidesToShow: 7,
    slidesToScroll: 1,
    centerMode: false,
    centerPadding: '10px',
    dots: false,
    arrows:true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1200, // For devices with width <= 1200px
        settings: {
          slidesToShow: 5,
        },
      },
      {
        breakpoint: 992, // For devices with width <= 992px
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 768, // For devices with width <= 768px
        settings: {
          slidesToShow: 3,
          arrows:false,
        },
      },
      {
        breakpoint: 576, // For devices with width <= 576px
        settings: {
          slidesToShow: 2,
          arrows:false,
        },
      },
      {
        breakpoint: 375, // For devices with width <= 375px
        settings: {
          slidesToShow: 2,
          arrows:false,
        },
      },
    ],
  };
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axiosInstance.get('/api/category/getcategory');
        ('Fetched categories:', res.data);
        const filteredCategories = res.data.filter(category => category.is_slider_on === true);
        setCategories(filteredCategories); // Update the state with filtered categories
      } catch (err) {
        console.log('Error fetching categories:', err);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div className="slider-container">
      {categories.length < 7 ? (
        <div className="flex flex-wrap justify-center item-center gap-4">
          {categories.map((category, index) => (
            <div key={category._id}>
              <CategoryCard slug={`${category.slug}`} image={`http://localhost:3000${category.image}`} alt={category.name} text={category.name} />
            </div>
          ))}
        </div>
      ):(
        <Slider {...settings}>
          {categories.map((category, index) => (
            <div key={category._id}>
              <CategoryCard slug={`${category.slug}`} image={`http://localhost:3000${category.image}`} alt={category.name} text={category.name} />
            </div>
          ))}
        </Slider>
      )}
      
    </div>
  );
};

export default CategorySlider;
