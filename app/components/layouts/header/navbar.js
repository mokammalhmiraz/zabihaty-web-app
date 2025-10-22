"use client";
import React, { useState } from "react";
import Flex from "@/app/components/common/flex";
import Container from "@/app/components/common/container";
import Bar from "@/app/components/common/bar";
import Image from "next/image";
import Link from "next/link";
import Food from "@/assets/NavBar-icons/food.png";
import Sheep from "@/assets/NavBar-icons/sheep.png";
import Goat from "@/assets/NavBar-icons/goat.png";
import Cow from "@/assets/NavBar-icons/cow.png";
import Chicken from "@/assets/NavBar-icons/chicken.png";
import Fish from "@/assets/NavBar-icons/sea.png";
import Turkey from "@/assets/NavBar-icons/turkey.png";
import Butchery from "@/assets/NavBar-icons/butchery.png";
import { MdDinnerDining, MdMenu, MdClose } from "react-icons/md";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const iconGreen = { color: "#003725" };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <div className="bg-[#F0F2F1]">
        <Container>
          <Flex className="justify-between items-center pt-3 pb-3">
            {/* Hamburger Button for Mobile & Tablet */}
            <button
              className="lg:hidden text-[#003725]"
              onClick={toggleMenu}
            >
              {isMenuOpen ? <MdClose size={30} /> : <MdMenu size={30} />}
            </button>

            {/* Desktop Menu (for screens >= 1024px) */}
            <Flex className="hidden lg:flex flex-row justify-between items-center w-full">
              <Link href="/category/groceries">
                <Flex className="flex-row items-center">
                  <Image src={Food} alt="Food" />
                  <p className="pl-3 text-[#003725]">Groceries</p>
                </Flex>
              </Link>
              <Bar className="border-l h-10" />
              <Link href="/category/sheep">
                <Flex className="flex-row items-center">
                  <Image src={Sheep} alt="Sheep" />
                  <p className="pl-3 text-[#003725]">Sheep</p>
                </Flex>
              </Link>
              <Bar className="border-l h-10" />
              <Link href="/category/goat">
                <Flex className="flex-row items-center">
                  <Image src={Goat} alt="Goat" />
                  <p className="pl-3 text-[#003725]">Goat</p>
                </Flex>
              </Link>
              <Bar className="border-l h-10" />
              <Link href="/category/cow">
                <Flex className="flex-row items-center">
                  <Image src={Cow} alt="Cow" />
                  <p className="pl-3 text-[#003725]">Cow</p>
                </Flex>
              </Link>
              <Bar className="border-l h-10" />
              <Link href="/category/chicken">
                <Flex className="flex-row items-center">
                  <Image src={Chicken} alt="Chicken" />
                  <p className="pl-3 text-[#003725]">Chicken</p>
                </Flex>
              </Link>
              <Bar className="border-l h-10" />
              <Link href="/category/Fish">
                <Flex className="flex-row items-center">
                  <Image src={Fish} alt="Fish" />
                  <p className="pl-3 text-[#003725]">Fish</p>
                </Flex>
              </Link>
              <Bar className="border-l h-10" />
              <Link href="/category/turkey">
                <Flex className="flex-row items-center">
                  <Image src={Turkey} alt="Turkey" />
                  <p className="pl-3 text-[#003725]">Turkey</p>
                </Flex>
              </Link>
              <Bar className="border-l h-10" />
              <Link href="/category/butchery">
                <Flex className="flex-row items-center">
                  <Image src={Butchery} alt="Butchery" />
                  <p className="pl-3 text-[#003725]">Butchery</p>
                </Flex>
              </Link>
              <Bar className="border-l h-10" />
              <Link href="/category/event-catering/event-main">
                <Flex className="flex-row items-center">
                  <MdDinnerDining size={30} style={iconGreen} />
                  <p className="pl-3 text-[#003725]">Catering & Events</p>
                </Flex>
              </Link>
            </Flex>
          </Flex>

          {/* Mobile & Tablet Menu (for screens < 1024px) */}
          {isMenuOpen && (
            <div className="text-center lg:hidden bg-[#F0F2F1] pb-4">
              <Link href="/category/groceries">
                <Flex className="flex-row justify-center items-center">
                  <Image src={Food} alt="Food" />
                  <p className="pl-3 text-[#003725]">Groceries</p>
                </Flex>
              </Link>
              <Bar className="border-b w-full my-2" />
              <Link href="/pages/customer-site/category/sheeppage">
                <Flex className="flex-row justify-center items-center">
                  <Image src={Sheep} alt="Sheep" />
                  <p className="pl-3 text-[#003725]">Sheep</p>
                </Flex>
              </Link>
              <Bar className="border-b w-full my-2" />
              <Link href="/pages/customer-site/category/goatpage">
                <Flex className="flex-row justify-center items-center">
                  <Image src={Goat} alt="Goat" />
                  <p className="pl-3 text-[#003725]">Goat</p>
                </Flex>
              </Link>
              <Bar className="border-b w-full my-2" />
              <Link href="/pages/customer-site/category/cowpage">
                <Flex className="flex-row justify-center items-center">
                  <Image src={Cow} alt="Cow" />
                  <p className="pl-3 text-[#003725]">Cow</p>
                </Flex>
              </Link>
              <Bar className="border-b w-full my-2" />
              <Link href="/category/chicken">
                <Flex className="flex-row justify-center items-center">
                  <Image src={Chicken} alt="Chicken" />
                  <p className="pl-3 text-[#003725]">Chicken</p>
                </Flex>
              </Link>
              <Bar className="border-b w-full my-2" />
              <Link href="/category/butchary">
                <Flex className="flex-row justify-center items-center">
                  <Image src={Fish} alt="Fish" />
                  <p className="pl-3 text-[#003725]">Fish</p>
                </Flex>
              </Link>
              <Bar className="border-b w-full my-2" />
              <Link href="#">
                <Flex className="flex-row justify-center items-center">
                  <Image src={Turkey} alt="Turkey" />
                  <p className="pl-3 text-[#003725]">Turkey</p>
                </Flex>
              </Link>
              <Bar className="border-b w-full my-2" />
              <Link href="/category/butchary">
                <Flex className="flex-row justify-center items-center">
                  <Image src={Butchery} alt="Butchery" />
                  <p className="pl-3 text-[#003725]">Butchery</p>
                </Flex>
              </Link>
              <Bar className="border-b w-full my-2" />
              <Link href="/category/event-catering/event-main">
                <Flex className="flex-row justify-center items-center">
                  <MdDinnerDining size={30} style={iconGreen} />
                  <p className="pl-3 text-[#003725]">Catering & Events</p>
                </Flex>
              </Link>
            </div>
          )}
        </Container>
      </div>
    </>
  );
};

export default Navbar;
