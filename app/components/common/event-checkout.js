import React, { useState,useEffect } from "react";
import Flex from "@/app/components/common/flex";
import Button from "@/app/components/common/button";
import Input from "@/app/components/common/input";
import SubHead from "@/app/components/headers/sub-head";
import MidHead from "@/app/components/headers/mid-head";
import PortionHead from "@/app/components/headers/portion-head";
import { IoIosClose } from "react-icons/io";
import { FaRegTrashAlt } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import axiosInstance from "@/app/auth/utils/axiosInstance";
import {
  Increment,
  Decrement,
  removefromeventcart,
} from "@/app/redux/eventcartSlice";
const eventcheckout = ({ onClose, value }) => {
  const dispatch = useDispatch();
  const eventcart = useSelector((state) => state.eventcart.eventcartItem);
  const [addcart, SetAddcart] = useState(true);
  const [isOpen1, setIsOpen1] = useState(true);
  const [isOpen2, setIsOpen2] = useState(true);
  const [isOpen3, setIsOpen3] = useState(true);
  const [isOpen4, setIsOpen4] = useState(true);
  const toggleDropdown1 = () => setIsOpen1(!isOpen1);
  const toggleDropdown2 = () => setIsOpen2(!isOpen2);
  const toggleDropdown3 = () => setIsOpen3(!isOpen3);
  const toggleDropdown4 = () => setIsOpen4(!isOpen4);
  const [selectedValue1, setSelectedValue1] = useState("");
  const [selectedValue2, setSelectedValue2] = useState("");
  const [eventName, setEventName] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [description, setDescription] = useState("");
  const [noOfGuest, setNoOfGuest] = useState("");
  const [dateOfEvent, setDateOfEvent] = useState("");
  const [location, setLocation] = useState("");
  const [selectedEvent, setSelectedEvent] = useState(null);
  useEffect(() => {
    if (value) {
      setSelectedEvent(value);
    }
  }, [value]);

  const handleSelection1 = (event) => {
    setSelectedValue1(event.target.value);
  };
  const handleSelection2 = (event) => {
    setSelectedValue2(event.target.value);
  };

  const handleCheckout = async () => {
    try {
      const response = await axiosInstance.post("http://localhost:3000/api/event/create-event-order", {
        event_type: selectedEvent,
        event_name: eventName,
        date_of_event: new Date(dateOfEvent),
        location: location,
        no_of_guests: noOfGuest,
        name: name,
        email: email,
        phone: phone,
        description: description,
        quantities: eventcart.map(item => ({
          item_name: item.ProductHead,
          quantity: item.quantity,
          price: item.price
        })),
        order_status: "pending",
        order_progress: "order placed",
        order_price: totalPrice
      });
      window.location.reload();
    } catch (error) {
      console.error("Error creating order:", error);
    }
  };

  const [totalPrice, setTotalPrice] = useState(0);
  useEffect(() => {
      if (eventcart.length === 0) {
        setTotalPrice(0);
      } else {
        const cartTotal = eventcart.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        );
        setTotalPrice(cartTotal);
      }
    }, []);

  return (
    <>
      <div className="bg-white px-5 py-8 rounded-2xl">
        <IoIosClose onClick={onClose} size={30} className="text-dark-green" />
        <Flex className="justify-between lg:flex-row xs:flex-col">
          <div className="w-full lg:pl-5 xs:p-0">
            <SubHead className="text-dark-green text-30">
              What is your contact info ?
            </SubHead>
            <p className="text-16 text-dark-light-ash">
              Provide your contact details for event planning purposes.
            </p>
            <div className="mt-5">
              <div className="mb-5">
                <label
                  className="text-dark-green font-medium "
                  htmlFor="eventname"
                >
                  Event Name
                </label>
                <Input
                  className="border border-darkash w-full p-3 rounded-md shadow-sm resize-none focus:outline-none"
                  type="text"
                  placeholder="Event Name"
                  onChange={(e) => setEventName(e.target.value)}
                />
              </div>

              <div className="mb-5">
                <label className="text-dark-green font-medium " htmlFor="name">
                  Name
                </label>
                <Input
                  className="border border-darkash w-full p-3 rounded-md shadow-sm resize-none focus:outline-none"
                  type="text"
                  placeholder="Your Name"
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="mb-5">
                <label className="text-dark-green font-medium " htmlFor="email">
                  Email
                </label>
                <Input
                  className="border border-darkash w-full p-3 rounded-md shadow-sm resize-none focus:outline-none"
                  type="mail"
                  placeholder="Example@gmail.com"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="mb-5">
                <label
                  className="text-dark-green font-medium "
                  htmlFor="number"
                >
                  Phone Number
                </label>
                <Input
                  className="border border-darkash w-full p-3 rounded-md shadow-sm resize-none focus:outline-none"
                  type="text"
                  placeholder="+1 865-123 88"
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="mb-5">
                <label
                  className="text-dark-green font-medium "
                  htmlFor="description"
                >
                  Description
                </label>
                <textarea
                  rows="5"
                  className="block p-3 w-full rounded-md shadow-sm resize-none focus:outline-none border border-darkash"
                  placeholder="Description"
                  onChange={(e) => setDescription(e.target.value)}
                ></textarea>
              </div>

              <div className="mb-5">
                <label
                  className="text-dark-green font-medium "
                  htmlFor="guestnumber"
                >
                  No Of Guest
                </label>
                <Input
                  className="border border-darkash w-full p-3 rounded-md shadow-sm resize-none focus:outline-none"
                  type="text"
                  onChange={(e) => setNoOfGuest(e.target.value)}
                  placeholder="Guest Number"
                />
              </div>

              <div className="mb-5">
                <label
                  className="text-dark-green font-medium "
                  htmlFor="description"
                >
                  Event Date
                </label>
                <div className="mt-3 bg-white p-5 pt-2 pb-2 border rounded-xl">
                  <Input
                    className="w-full px-3 text-center"
                    type="date"
                    placeholder="Event Date"
                    onChange={(e) => setDateOfEvent(e.target.value)}
                  />
                </div>
              </div>

              <div className="mb-5">
                <label
                  className="text-dark-green font-medium "
                  htmlFor="location"
                >
                  Select your venue location
                </label>
                <Input
                  className="border border-darkash w-full p-3 rounded-md shadow-sm resize-none focus:outline-none"
                  type="text"
                  placeholder="Looking for venues"
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
            </div>
          </div>
          <div className="w-full lg:pr-5 xs:p-0">
            <div className="mb-4">
              <div className="bg-ash m-2 rounded-xl gap-y-4">
                {eventcart.length > 0 ? (
                  eventcart.map((item, index) => (
                    <Flex
                      key={index}
                      className="flex-col sm:flex-row bg-pale-green rounded-xl m-4 my-5"
                    >
                      <Flex className="bg-white rounded-l-xl h-[160px] w-full sm:w-2/6">
                        <img
                          src={item.image}
                          className="rounded-l-xl object-contain"
                          alt="cart"
                        />
                      </Flex>
                      <Flex className="flex-col w-full sm:w-4/6 h-[160px] rounded-r-xl">
                        <Flex className="flex-col justify-between p-4">
                          <MidHead className="font-semibold text-dark-green text-xl lg:text-3xl">
                            {item.ProductHead}
                          </MidHead>
                          <PortionHead
                            className="font-medium text-dark-green text-sm lg:text-medium"
                            text={item.StoreHead}
                          />
                        </Flex>
                        <Flex className="justify-between items-end px-4">
                          <div className="font-semibold text-dark-green text-lg lg:text-2xl">
                            ${item.quantity * item.price}
                          </div>
                          <Flex className="items-center">
                            <div
                              className="text-sm lg:text-22 bg-dark-green text-white px-4 py-2 rounded-2xl cursor-pointer text-center"
                              onClick={() => dispatch(Decrement(item))}
                            >
                              -
                            </div>
                            <div className="text-sm lg:text-22 bg-light-green py-2 px-4 rounded-2xl mx-2">
                              {item.quantity}
                            </div>
                            <div
                              className="text-sm lg:text-22 bg-dark-green text-white px-4 py-2 rounded-2xl cursor-pointer text-center"
                              onClick={() => dispatch(Increment(item))}
                            >
                              +
                            </div>
                            <div
                              className="text-sm lg:text-22 bg-maroon-red text-white mx-2 px-4 py-2 rounded-full cursor-pointer text-center"
                              onClick={() =>
                                dispatch(removefromeventcart(item))
                              }
                            >
                              <FaRegTrashAlt />
                            </div>
                          </Flex>
                        </Flex>
                      </Flex>
                    </Flex>
                  ))
                ) : (
                  <div className="text-lg lg:text-8xl font-semibold text-dark-green py-8 text-center my-12">
                    Cart is Empty!
                  </div>
                )}
              </div>
            </div>
          </div>
        </Flex>
        <Flex className="justify-center">
          <Button
            onClick={handleCheckout}
            className="w-1/2 text-white font-semibold rounded-lg transition duration-300 bg-dark-green"
          >
            Submit
          </Button>
        </Flex>
      </div>
    </>
  );
};

export default eventcheckout;
