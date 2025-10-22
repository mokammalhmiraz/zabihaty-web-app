"use client";
import React, { useState, Fragment, useContext } from "react";
import Image from "next/image";
import Link from "next/link";
import Flex from "@/app/components/common/flex";
import Container from "@/app/components/common/container";
import Input from "@/app/components/common/input";
import Logo from "@/assets/images/logo.png";
import Backgound from "@/app/components/common/background";
import LoginFloat from "@/app/components/common/loginfloat";
import { Menu, Transition } from "@headlessui/react";
import { MdMyLocation } from "react-icons/md";
import { CiHeart } from "react-icons/ci";
import { FaSearch, FaRegUser } from "react-icons/fa";
import { FaBasketShopping } from "react-icons/fa6";
import { GoGear } from "react-icons/go";
import { MdLogout } from "react-icons/md";
import { useSelector } from "react-redux";
import { AuthContext } from "@/app/auth/context/AuthContext";

const Head = () => {
  
  const [isLoginPopupOpen, setLoginPopupOpen] = useState(false);
  const cart = useSelector((state) => state.cart.cartItem);
  const iconStyles = { color: "#ffffff" };
  const iconGreen = { color: "#003725" };
  const { user, logout } = useContext(AuthContext);

  // let user = null;
  // try {
  //   user = JSON.parse(localStorage.getItem("user"));
  // } catch (error) {
  //   console.error("Error parsing user from localStorage", error);
  // }


  const handleLogOut = () => {
    localStorage.removeItem("user");
    logout();
    window.location.href = "/";
  };
  const handleLoginClick = () => {
    setLoginPopupOpen(!isLoginPopupOpen);
  };

  return (
    <>
      {isLoginPopupOpen && (
        <div className="fixed inset-0 z-50 flex justify-center items-center backdrop-blur">
          <LoginFloat setIsLoginVisible={setLoginPopupOpen} />
        </div>
      )}
      <Container>
        <Flex className="lg:justify-between xs:justify-center items-center flex-wrap pt-4 sm:pt-6 pb-4 sm:pb-6">
          {/* Logo */}
          <Link href="/">
            <Image src={Logo} alt="Logo" />
          </Link>

          {/* Right Section */}
          <Flex className=" md:flex-row xs:flex-col items-center w-full sm:w-auto mt-4 sm:mt-0">

            <Flex className="md:justify-end xs:justify-between items-center md:w-fit xs:w-full lg:mt-0 md:mt-5">
              {/* Address */}
              {/* <Flex className="items-center mb-4 sm:mb-0 lg:w-[250px] md:w-full">
                <MdMyLocation size={30} style={iconGreen} />
                <div className="pl-2 text-[#003725]">
                  <p>Select Address</p>
                  <p className="text-xs">Home</p>
                </div>
              </Flex> */}

              {/* Wishlist */}
              <Flex className="md:justify-center xs:justify-end items-center pr-2 mb-4 sm:mb-0 ml-0">
                  <CiHeart size={30} style={iconGreen} />
                  <p className="pl-2 text-[#003725]">Wish List</p>
              </Flex>
            </Flex>

            {/* Search Bar */}
            <Flex className="items-center w-full sm:w-80 border-solid border pl-5 rounded-full bg-white mb-4 sm:mb-0">
              <Input className="w-full" placeholder="Search for product..." />
              <Backgound className="bg-[#003725] p-5 pl-8 pr-5 rounded-r-full">
                <FaSearch style={iconStyles} />
              </Backgound>
            </Flex>

            <Flex className='md:justify-end xs:justify-between md:w-fit xs:w-full'>
              {/* User Menu */}
              <Menu as="div" className="relative inline-block text-left">
              {!user?._id ? (
                <div onClick={handleLoginClick}>
                  <Menu.Button>
                    <Backgound className="bg-[#FFFFFF] p-5 rounded-full ml-0 sm:ml-8 shadow-md">
                      <FaRegUser />
                    </Backgound>
                  </Menu.Button>
                </div>
              ) : (
                <div>
                  <Menu.Button>
                    <Backgound className="bg-[#FFFFFF] p-5 rounded-full ml-0 sm:ml-8 shadow-md">
                      <FaRegUser />
                    </Backgound>
                  </Menu.Button>
                </div>
              )}

                <Transition
                  as={Fragment}
                  enter="transition ease-out duration-100"
                  enterFrom="transform opacity-0 scale-95"
                  enterTo="transform opacity-100 scale-100"
                  leave="transition ease-in duration-75"
                  leaveFrom="transform opacity-100 scale-100"
                  leaveTo="transform opacity-0 scale-95"
                >
                  <Menu.Items className="absolute right-0 z-10 mt-2 w-48 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                    <div className="py-1">
                      <Menu.Item>
                        {({ active }) => (
                          <Link
                            href="/dashboard"
                            className={`${
                              active ? "bg-gray-100 text-gray-900" : "text-gray-700"
                            } group flex items-center px-4 py-2 text-sm`}
                          >
                            <FaRegUser className="mr-2" />
                            Dashboard
                          </Link>
                        )}
                      </Menu.Item>
                      <Menu.Item>
                        {({ active }) => (
                          <Link
                            href="#"
                            className={`${
                              active ? "bg-gray-100 text-gray-900" : "text-gray-700"
                            } group flex items-center px-4 py-2 text-sm`}
                          >
                            <GoGear className="mr-2" />
                            Setting
                          </Link>
                        )}
                      </Menu.Item>
                    </div>
                    <div className="py-1">
                      <Menu.Item>
                        {({ active }) => (
                          <Link
                            href="#"
                            className={`${
                              active ? "bg-gray-100 text-gray-900" : "text-gray-700"
                            } group flex items-center px-4 py-2 text-sm`}
                            onClick={handleLogOut}
                          >
                            <MdLogout className="mr-2" />
                            Log out
                          </Link>
                        )}
                      </Menu.Item>
                    </div>
                  </Menu.Items>
                </Transition>
              </Menu>

              {/* Cart */}
              <Link href="/shoppingcart">
                <Backgound className="bg-[#FFFFFF] p-5 rounded-full ml-4 sm:ml-8 shadow-md relative">
                  <FaBasketShopping />
                  <Backgound className="bg-[#003725] rounded-full w-5 h-5 absolute top-0 right-0">
                    <p className="text-xs text-[#ffffff]">{cart.length}</p>
                  </Backgound>
                </Backgound>
              </Link>
            </Flex>
          </Flex>
        </Flex>
      </Container>
    </>
  );
};

export default Head;
