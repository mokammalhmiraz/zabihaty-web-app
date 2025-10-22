"use client";
import React from "react";
import Link from "next/link";
import Container from "@/app/components/common/container";
import MidHead from "@/app/components/headers/mid-head";
import Flex from "@/app/components/common/flex";
import Button from "@/app/components/common/button";
import SubHead from "@/app/components/headers/sub-head";
import EventInfo from "@/app/components/event/event-request";
import { CiViewList } from "react-icons/ci";
import { MdEventNote } from "react-icons/md";
import axiosInstance from "@/app/auth/utils/axiosInstance";
import { useEffect } from "react";

const eventmain = () => {
  const [eventOrders, setEventOrders] = React.useState([]);
  const user = JSON.parse(localStorage.getItem("user"));
  useEffect(() => {
    const fetchEventOrders = async () => {
        try {
            const res = await axiosInstance.get('http://localhost:3000/api/event/get-event-orders');
            const filteredProducts = res.data.filter(products => products.email === user.email);
            setEventOrders(filteredProducts);
        } catch (err) {
            console.log(err);
        }
    };
    fetchEventOrders();
}, []);
  return (
    <>
      <Container>
        <div>
          {/* Event Header */}
          <Flex className="flex-col sm:flex-row justify-between items-center mt-10 text-center sm:text-left">
            <Flex className="items-center mb-6 sm:mb-0">
              <CiViewList size={80} className="text-dark-green" />
              <div className="sm:ml-4">
                <MidHead className="font-bold text-2xl sm:text-3xl text-dark-green">
                  Ready to Plan Your Event?
                </MidHead>
                <p className="text-base sm:text-lg text-ash-black">
                  Select your event type and we'll help you organize everything!
                </p>
              </div>
            </Flex>
            <Link href="/category/event-catering/book-event">
              <Button className="bg-pale-yellow text-dark px-6 py-3 text-sm sm:text-base">
                Book an Event
              </Button>
            </Link>
          </Flex>

          {/* Event Requests Header */}
          <Flex className="items-center pt-10">
            <MdEventNote size={30} className="text-dark-green" />
            <SubHead className="text-base sm:text-lg pl-2 text-dark-green">
              Your Event Requests
            </SubHead>
          </Flex>

          {/* Event Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 my-8">
            {eventOrders.map((order) => {
              const eventDate = new Date(order.date_of_event);
              const formattedDate = eventDate.toLocaleDateString('en-US', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              });
              return (
                <EventInfo
                  key={order._id}
                  eventName={order.event_name}
                  category={order.event_type}
                  price={order.order_price}
                  date={formattedDate}
                />
              );
            })}
          </div>
        </div>
      </Container>
    </>
  );
};

export default eventmain;
