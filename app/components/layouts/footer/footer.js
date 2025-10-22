import React from 'react';
import Link from 'next/link';
import Container from '@/app/components/common/container';
import MidHead from '@/app/components/headers/mid-head';
import Flex from '@/app/components/common/flex';
import List from '@/app/components/common/list';
import Bar from '@/app/components/common/bar';
import Background from '@/app/components/common/background';
import PortionHead from '@/app/components/headers/portion-head';
import Image from 'next/image';
import logo from '@/assets/images/logo.png';
import apple from '@/assets/images/apple.png';
import google from '@/assets/images/google.png';
import masterd from '@/assets/images/mastercard.png';
import visa from '@/assets/images/visa.png';
import paypal from '@/assets/images/paypal.png';
import amex from '@/assets/images/amex.png';
import delivery from '@/assets/images/delivery.png';
import support from '@/assets/images/support.png';
import payment from '@/assets/images/payment.png';
import { FaFacebookSquare, FaTiktok, FaInstagram, FaPinterest, FaCopyright } from 'react-icons/fa';
import { BiPhoneCall } from 'react-icons/bi';
import { CiLocationOn, CiMail, CiClock2 } from 'react-icons/ci';

const Footer = () => {
  let iconStyles = { color: '#003725' };
  return (
    <>
      <section className="bg-[#ffffff] mt-20 pt-14">
        <Container>
          {/* Company Info and Quick Links */}
          <Flex className="flex-wrap">
            {/* Company Info */}
            <div className="w-full md:w-4/12 mb-6 md:mb-0">
              <Image src={logo} alt="Logo" className="mb-4" />
              <Flex className="items-center mt-3">
                <CiLocationOn size={20} style={iconStyles} />
                <p className="text-sm pl-2">
                  Address: Galleria Houston, Rice
                  <br />
                  Village, Memorial City Mall.
                </p>
              </Flex>
              <Flex className="items-center mt-3">
                <CiMail size={20} style={iconStyles} />
                <p className="text-sm pl-2">Email: contact@upwork.com</p>
              </Flex>
              <Flex className="items-center mt-3">
                <CiClock2 size={20} style={iconStyles} />
                <p className="text-sm pl-2">Hours: 09:00 - 18:00/ Mon - Sat </p>
              </Flex>
            </div>

            {/* Links Sections */}
            <div className="w-full sm:w-6/12 md:w-2/12 mb-6 md:mb-0">
              <PortionHead text="Company " className="mb-4" />
              <ul className="gap-y-1.5 flex flex-col text-black">
                <List text="About us" />
                <List text="Helping Hands" />
                <List text="Terms and condition" />
                <List text="Contact Us" />
                <Link href="/privacy&policy">
                <List text="Privacy & Policy" />
                </Link>
              </ul>
            </div>
            <div className="w-full sm:w-6/12 md:w-2/12 mb-6 md:mb-0">
              <PortionHead text="Account " className="mb-4" />
              <ul className="gap-y-1.5 flex flex-col text-grey">
                <List text="Sign In" />
                <List text="My Wishlist" />
                <List text="Track My Order" />
                <List text="Help Ticket" />
                <List text="Shipping Details" />
              </ul>
            </div>
            <div className="w-full sm:w-6/12 md:w-2/12 mb-6 md:mb-0">
              <PortionHead text="Payment & Shipping" className="mb-4" />
              <ul className="gap-y-1.5 flex flex-col text-grey">
                <List text="Terms of Use" />
                <List text="Payment Methods" />
                <List text="Shipping Guide" />
                <List text="Locations We Ship To" />
                <List text="Estimated Delivery Time" />
              </ul>
            </div>

            {/* App and Payment Methods */}
            <div className="w-full sm:w-6/12 md:w-2/12">
              <PortionHead text="Install App" className="mb-4" />
              <p className="text-sm mb-2">From App Store or Google Play</p>
              <Flex className="justify-between">
                <Image src={google} alt="Google Play" width={100} />
                <Image src={apple} alt="App Store" width={100} />
              </Flex>
              <p className="text-sm mb-2 mt-5">Secured Payment Gateways</p>
              <Flex className="flex-wrap items-center justify-between">
                <Image src={paypal} alt="PayPal" />
                <Image src={masterd} alt="MasterCard" />
                <Image src={visa} alt="Visa" />
                <Image src={amex} alt="Amex" />
              </Flex>
            </div>
          </Flex>

          {/* Highlights */}
          <Bar className="border-b h-1 mt-10" />
          <Flex className="flex-wrap justify-between mt-10">
            <Flex className="items-center mb-4 md:mb-0 w-full sm:w-1/3">
              <Background className="bg-[#003725] h-20 w-20 rounded-full">
                <Image src={delivery} alt="Delivery" />
              </Background>
              <div className="pl-2">
                <PortionHead text="Free Delivery" />
                <p className="text-sm">Free UK shipping when you spend $30</p>
              </div>
            </Flex>
            <Flex className="items-center mb-4 md:mb-0 w-full sm:w-1/3">
              <Background className="bg-[#003725] h-20 w-20 rounded-full">
                <Image src={support} alt="Support" />
              </Background>
              <div className="pl-2">
                <PortionHead text="24/7 Support" />
                <p className="text-sm">We are always ready to take your phone</p>
              </div>
            </Flex>
            <Flex className="items-center w-full sm:w-1/3">
              <Background className="bg-[#003725] h-20 w-20 rounded-full">
                <Image src={payment} alt="Payment" />
              </Background>
              <div className="pl-2">
                <PortionHead text="Delivery Anywhere" />
                <p className="text-sm">Delivery to any point of the city and regions</p>
              </div>
            </Flex>
          </Flex>

          {/* Footer Bottom */}
          <Bar className="border-b h-1 mt-10" />
          <Flex className="flex-wrap justify-between mt-10 pb-10 text-center sm:text-left">
            <Flex className="items-center mb-4 md:mb-0 w-full sm:w-1/3 xs:justify-center sm:justify-start">
              <FaCopyright />
              <p className="text-sm pl-2">Copyright 2024</p>
            </Flex>
            <Flex className="items-center mb-4 md:mb-0 w-full sm:w-1/3 xs:justify-center sm:justify-start">
              <BiPhoneCall size={25} style={iconStyles} className="mr-2" />
              <MidHead className="text-[#003725]">855-123-4547</MidHead>
            </Flex>
            <Flex className="items-center justify-center w-full sm:w-1/3">
              <p className="text-sm">Follow Us</p>
              <Flex className="pl-2">
                <Background className="bg-[#FEBC1F] rounded p-2 ml-2">
                  <FaFacebookSquare />
                </Background>
                <Background className="bg-[#FEBC1F] rounded p-2 ml-2">
                  <FaInstagram />
                </Background>
                <Background className="bg-[#FEBC1F] rounded p-2 ml-2">
                  <FaPinterest />
                </Background>
                <Background className="bg-[#FEBC1F] rounded p-2 ml-2">
                  <FaTiktok />
                </Background>
              </Flex>
            </Flex>
          </Flex>
        </Container>
      </section>
    </>
  );
};

export default Footer;
