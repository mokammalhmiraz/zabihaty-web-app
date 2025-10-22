"use client";
import React from 'react';
import Container from "@/app/components/common/container";
import MidHead from "@/app/components/headers/mid-head";
import Flex from "@/app/components/common/flex";
import WeeklyCardSlider from "@/app/components/layouts/weekly/weekly-card-slider";
import Products from "@/app/components/layouts/product/products";
import Filter from "@/app/components/layouts/category/filter";
import axiosInstance from "@/app/auth/utils/axiosInstance";
import { useEffect, useState } from 'react';

export default function chickenpage({ params: paramsPromise }) {
    const params = React.use(paramsPromise);

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    const [productcategory, setProductCategory] = useState('');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axiosInstance.get('http://localhost:3000/api/product/get-products');
                const filteredProducts = res.data.filter(products => products.status === true);
                setProducts(filteredProducts);
            } catch (err) {
                console.log(err);
            }
        };
        fetchProducts();
    }, []);
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await axiosInstance.get('http://localhost:3000/api/category/getcategory');
                setCategories(res.data);
            } catch (err) {
                console.log(err);
            }
        };
        fetchCategories();
    }, []);
    useEffect(() => {
        if (categories.some(category => category.slug === params.ctg)) {
            const matchedCategory = categories.find(category => category.slug === params.ctg);
            setProductCategory(matchedCategory.name);
        }
    }, [categories, params.ctg]);

    return (
        <> 
            
            <Container>
                <Flex className="flex-col sm:flex-row justify-between text-dark-green tracking-widest sm:py-10 py-6">
                    <MidHead className="font-bold text-2xl underline underline-offset-4 leading-4 text-center sm:text-left">
                        Deals of The Week
                    </MidHead>
                </Flex>

                {/* Head Start part */}
                <Flex className="flex-col lg:flex-row justify-between mb-12">
                    {/* Filter and Weekly Deals part */}
                    <div className="w-full lg:w-3/12 mb-8 lg:mb-0">
                        <div className="mb-6 sm:mb-12">
                            <Filter />
                        </div>
                        <div className="">
                            <WeeklyCardSlider />
                        </div>
                    </div>

                    <div className="w-full lg:w-8/12">
                        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {products.filter(product => product.category === productcategory).map((product, index) => (
                                <div key={index} className="rounded-2xl" >
                                    <Products id={product._id}
                                        href={`./../products/${product._id}`}
                                        src={`http://localhost:3000${product.image}`}
                                        ProductHead={product.title}
                                        Price={product.original_price}
                                        OfferPrice={product.original_price-((product.discount_percentage/100)*product.original_price)}
                                        className=""
                                        alt={product.title}
                                        text={`${product.discount_percentage}% OFF`}
                                        snap_status={product.snap_status}
                                    ></Products>
                                </div>
                            ))}
                        </div>
                    </div>
                </Flex>
            </Container>
        </>
    )
}
