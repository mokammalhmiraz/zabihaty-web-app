'use client'
import React, {useState,useEffect} from 'react'
import Link from 'next/link'
import Container from "@/app/components/common/container"
import Flex from "@/app/components/common/flex"
import Button from '@/app/components/common/button'
import SubHead from '@/app/components/headers/sub-head'
import EventCart from '@/app/components/event/event-category'
import EventProduct from '@/app/components/event/event-cart'
import EventCheckout from '@/app/components/common/event-checkout'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { GoVerified } from "react-icons/go";
import axiosInstance from "@/app/auth/utils/axiosInstance";

const bookevent = () => {
    const [selectedEvent, setselectedEvent] = useState(null);
    

    const [showCustomizeMenu, setshowCustomizeMenu] = useState(true); // Track which div is visible
    const handleCustomizeMenu = () => {
        setActiveCustomizeMenu(activeCustomizeMenu === 1 ? 2 : 1);
        setshowCustomizeMenu(!showCustomizeMenu);
        setshowPreferedEvent(true)
    };
    
    const [isPopupVisible, setIsPopupVisible] = useState(false);
    const openPopup = () => {
        setIsPopupVisible(true);
    };
    const closePopup = () => {
        setIsPopupVisible(false);
    };

    const settings = {
        infinite: true,
        speed: 500,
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
            { breakpoint: 768, settings: { arrows: false, slidesToShow: 2 } },
            { breakpoint: 480, settings: { arrows: false, slidesToShow: 1 } },
        ],
        //fade:true,
      }

    const [eventTypes, setEventTypes] = useState([]);
    const [products, setProducts] = useState([]);
    const groupedProducts = products.reduce((acc, product) => {
        if (!acc[product.item_type]) {
            acc[product.item_type] = [];
        }
        acc[product.item_type].push(product);
        return acc;
    }, {});


    useEffect(() => {
        const fetchEventTypes = async () => {
            try {
                const res = await axiosInstance.get('http://localhost:3000/api/event/get-event-types');
                const filteredEvents = res.data.filter(events => events.status === true);
                setEventTypes(filteredEvents);
            } catch (err) {
                console.log(err);
            }
        };
        fetchEventTypes();
    }, []);
    useEffect(() => {
        const fetchEventItems = async () => {
            try {
                const res = await axiosInstance.get('http://localhost:3000/api/event/get-event-items');
                const filteredProducts = res.data.filter(product => 
                    product.event_type === selectedEvent && product.status === true
                );
                setProducts(filteredProducts);
            } catch (err) {
                console.log(err);
            }
        };
        if (selectedEvent) {
            fetchEventItems();
        }
    }, [selectedEvent]);
return (
    <>
        {isPopupVisible && (
            <>
                <div className='fixed inset-0 z-50 flex justify-center items-center backdrop-blur'>
                    <div className='w-full h-full bg-darkash bg-opacity-40 absolute  left-[50%] -translate-x-1/2 overflow-scroll'>
                        <div className='w-[80%] mx-auto'>
                            <EventCheckout value={selectedEvent} onClose={closePopup}/>
                        </div>
                    </div>
                </div>
            </>
        )}
        <Container>
            <div className='lg:mb-20 lg:mt-20 xs:my-5'>
                <Flex className='flex-col'>
                    <Flex className='items-center'>
                        <GoVerified size={25}/>
                        <SubHead className='lg:text-30 xs:text-20 pl-2 text-dark-green'>Select your preferred type of event</SubHead>
                    </Flex>
                    <div className='pl-8 lg:text-20 xs:text-15'>
                        <p>Select the type of event you'd like to plan.</p>
                    </div>
                </Flex>
                <div className="gap-8 py-8 my-8 flex flex-row justify-center rounded-2xl overflow-hidden grid lg:grid-cols-5 md:grid-cols-3 xs:grid-cols-2 gap-10 ml-8 py-10">
                    {eventTypes.map((eventType) => (
                        <div key={eventType._id}>
                            <EventCart
                                onClick={() => setselectedEvent(eventType.name)}
                                src={`http://localhost:3000${eventType.image}`}
                                alt={eventType.name}
                                name={eventType.name}
                            />
                        </div>
                    ))}
                </div>
            </div>

            {selectedEvent && (
                <>
                    <Flex className='flex-col justify-center items-center pb-10'>
                        <SubHead className='text-30 pl-2 text-dark-green'>Customize your menu</SubHead>
                        <p>Tailor your menu to your specific needs and preferences.</p>
                    </Flex>
                    {Object.keys(groupedProducts).map((itemType, index) => (
                            <div key={index} className="my-4">
                                <SubHead className="text-xl my-4 capitalize">
                                        {itemType}
                                </SubHead>
                                <div className="grid lg:grid-cols-5 md:grid-cols-3 xs:grid-cols-2 gap-6">
                                    {groupedProducts[itemType].map((product, index) => (
                                        <div key={index}>
                                            <EventProduct
                                                src={`http://localhost:3000${product.image}`}
                                                alt={product.alt}
                                                ProductHead={product.item_name.length > 15 ? product.item_name.substring(0, 15) + '...' : product.item_name}
                                                info={product.description.length > 15 ? product.description.substring(0, 15) + '...' : product.description}
                                                price={product.price}
                                            />
                                        </div>
                                    ))}
                                </div>
                                    
                            </div>
                    ))}
                   
                </>
            )}

            <Flex className='justify-center mt-5'>
                <Link href='/category/event-catering/event-main'>
                    <Button className='bg-dark-green text-white px-50 mx-2'>Back</Button>
                </Link>
                
                {selectedEvent && (
                    <Button onClick={openPopup} className='bg-dark-green text-white px-50 mx-2'>Next</Button>
                )}
            </Flex>
        </Container>
    </>
)
}

export default bookevent