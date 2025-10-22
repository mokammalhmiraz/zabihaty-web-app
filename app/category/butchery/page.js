"use client";
import React, { useState,useEffect } from "react";
import Container from "@/app/components/common/container";
import MidHead from "@/app/components/headers/mid-head";
import Flex from "@/app/components/common/flex";
import Subcategorycard from "@/app/components/layouts/sub-category/sub-category-card";
import Subcard from "@/app/components/layouts/sub-category/sub-card";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import axiosInstance from "@/app/auth/utils/axiosInstance";

export default function Butchary() {
    const [selectedSpecies, setSelectedSpecies] = useState(null);
    const settings = {
        infinite: true,
        speed: 3000,
        rtl: false,
        slidesToShow: 5,
        slidesToScroll: 1,
        centerMode:true,
        centerPadding:'50px',
        dots: false, // Shows dots for navigation
        arrows: true, // Displays navigation arrows
        autoplay: true, // Enables autoplay
        autoplaySpeed: 700,
        responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 3 } },
            { breakpoint: 768, settings: { slidesToShow: 3 } },
            { breakpoint: 480, settings: { slidesToShow: 1 } },
        ],
        //fade:true,
    }

    const [species, setSpecies] = useState([]);
    const [butchery, setButchery] = useState([]);

    useEffect(() => {
        const fetchSpecies = async () => {
            try {
                const res = await axiosInstance.get('http://localhost:3000/api/butchery/getSpecies');
                setSpecies(res.data);
            } catch (err) {
                console.log(err);
            }
        };
        fetchSpecies();
    }, []);

    useEffect(() => {
        const fetchButchery = async () => {
            try {
                const res = await axiosInstance.get('http://localhost:3000/api/butchery/get-products');
                const filteredProducts = res.data.filter(products => products.status === true);
                setButchery(filteredProducts);
            } catch (err) {
                console.log(err);
            }
        };
        fetchButchery();
    }, []);

    return (
        <Container>
            <Flex className="justify-between text-dark-green pt-10">
                <MidHead className="text-2xl my-4">
                    Shop by <span className="text-dark-green font-bold">Species</span>
                </MidHead>
            </Flex>

            {/* Species Cards */}
            <div className="gap-8 py-8 bg-white my-8 justify-center rounded-2xl overflow-hidden lg:hidden md:block">
                <Slider {...settings}>
                        {species.map((card, index) => (
                            <div className="px-5" key={`${card.id}-${index}`}>
                                <Subcategorycard
                                    onClick={() => setSelectedSpecies(card.species)}
                                    src={`http://localhost:3000${card.image}`}
                                    alt={card.alt}
                                    text={card.name}
                                />
                            </div>
                        ))}
                </Slider>
            </div>
            <div className="lg:block xs:hidden">
                <div className="gap-8 py-8 bg-white my-8 flex flex-row justify-center rounded-2xl overflow-hidden">
                    {species.map((card, index) => (
                        <div key={`${card.id}-${index}`}>
                            <Subcategorycard
                                    onClick={() => setSelectedSpecies(card.name)}
                                    src={`http://localhost:3000${card.image}`}
                                    alt={card.name}
                                    text={card.name}
                                />
                        </div>
                    ))}
                </div>
            </div>

            {/* Breeds Section */}
            {/* {selectedSpecies && (
                <>
                    <MidHead className="text-2xl my-4">
                        Shop by <span className="text-dark-green font-bold capitalize">{selectedSpecies} Breed</span>
                    </MidHead>
                    <div className="gap-8 py-8 bg-white my-8 flex flex-row justify-center rounded-2xl overflow-hidden">
                        {breeds[selectedSpecies]?.map((breed) => (
                            <div key={breed.id}>
                                <Subcard
                                    href="./../product-details"
                                    src={breed.imgURL}
                                    alt={breed.alt}
                                    text={breed.text}
                                />
                            </div>
                        ))}
                    </div>
                </>
            )} */}

            {/* butchery Section */}
            {selectedSpecies && (
                <>
                    <MidHead className="text-2xl my-4">
                        butchery for <span className="text-dark-green font-bold capitalize">{selectedSpecies}</span>
                    </MidHead>
                    <div className="gap-8 py-8 bg-white my-8 flex flex-row justify-center rounded-2xl overflow-hidden">
                        {butchery
                            .filter(butchery => butchery.Species === selectedSpecies)
                            .map((butchery, index) => (
                                <div key={index}>
                                    <Subcard
                                        href={`./../butcheries/${butchery._id}`}
                                        src={`http://localhost:3000${butchery.image}`}
                                        alt={butchery.title}
                                        text={butchery.title}
                                    />
                                </div>
                            ))}
                    </div>
                </>
            )}
        </Container>
    );
}
