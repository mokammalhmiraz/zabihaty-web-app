"use client"
import React, {useState} from 'react'
import Container from "@/app/components/common/container"
import MidHead from "@/app/components/headers/mid-head"
import Flex from "@/app/components/common/flex"
import Button from '@/app/components/common/button'
import SubHead from '@/app/components/headers/sub-head'
import EventInfo from '@/app/components/event/event-request'
import EventCart from '@/app/components/event/event-category'
import EventProduct from '@/app/components/event/event-cart'
import EventCheckout from '@/app/components/common/event-checkout'
import EventImg1 from '@/assets/event/event1.png'
import EventImg2 from '@/assets/event/event2.png'
import EventImg3 from '@/assets/event/event3.png'
import EventImg4 from '@/assets/event/event4.png'
import EventImg5 from '@/assets/event/event5.png'
import Menu from '@/assets/event/menu.png'
import { CiViewList } from "react-icons/ci";
import { MdEventNote } from "react-icons/md";
import { GoVerified } from "react-icons/go";

const eventcatering = () => {
    const [activeEvent, setActiveEvent] = useState(1); // Track the active toggle button
    const [activePreferedEvent, setActivePreferedEvent] = useState(1); // Track the active toggle button
    const [activeCustomizeMenu, setActiveCustomizeMenu] = useState(1); // Track the active toggle button
    const [activeFullMenu, setActiveFullMenu] = useState(1); // Track the active toggle button

    const [showEvent, setshowEvent] = useState(false); // Track which div is visible
    const [showPreferedEvent, setshowPreferedEvent] = useState(true); // Track which div is visible
    const [showCustomizeMenu, setshowCustomizeMenu] = useState(true); // Track which div is visible
    const [showFullMenu, setshowFullMenu] = useState(true); // Track which div is visible

    const [isPopupVisible, setIsPopupVisible] = useState(false);
    const openPopup = () => {
        setIsPopupVisible(true);
    };

    const handleEvent = () => {
        setActiveEvent(activeEvent === 1 ? 2 : 1);
        setshowEvent(!showEvent);
        setshowFullMenu(true)
    };
    
    const handlePreferedEvent = () => {
        setActivePreferedEvent(activePreferedEvent === 1 ? 2 : 1);
        setshowPreferedEvent(!showPreferedEvent);
        setshowEvent(true)
    };
    
    const handleCustomizeMenu = () => {
        setActiveCustomizeMenu(activeCustomizeMenu === 1 ? 2 : 1);
        setshowCustomizeMenu(!showCustomizeMenu);
        setshowPreferedEvent(true)
    };
    
    const handleFullMenu = () => {
        setActiveFullMenu(activeFullMenu === 1 ? 2 : 1);
        setshowFullMenu(!showFullMenu);
        setshowCustomizeMenu(true)
    };
    const closePopup = () => {
        setIsPopupVisible(false);
        setIsLogoutVisible(false);
    };
  return (
    <>
        {isPopupVisible && (
            <>
                <div className='fixed inset-0 z-50 flex justify-center items-center backdrop-blur'>
                    <div className='w-full h-full bg-darkash bg-opacity-40 absolute  left-[50%] -translate-x-1/2 overflow-scroll'>
                        <div className='w-[80%] mx-auto'>
                            <EventCheckout onClose={closePopup}/>
                        </div>
                    </div>
                </div>
            </>
        )}
        
        <Container>
            {!showEvent && (
                <div>
                    <Flex className='justify-between items-center mt-10'>
                        <Flex className='items-center'>
                            <CiViewList size={80} className='text-dark-green'/>
                            <div>
                                <MidHead className='font-bold text-30 text-dark-green'>Ready to Plan Your Event?</MidHead>
                                <p className='text-20 text-ash-black'>Select your event type and we'll help you organize everything!</p>
                            </div>
                        </Flex>
                        <Button onClick={() => handlePreferedEvent(1)} className='bg-pale-yellow text-dark px-50 py-4'>Book an event</Button>
                    </Flex>
                    <Flex className='items-center pt-100'>
                        <MdEventNote size={30} className='text-dark-green'/>
                        <SubHead className='text-20 pl-2 text-dark-green'>Your Event Requests</SubHead>
                    </Flex>
                    <div className='grid grid-cols-3 gap-4 my-20'>
                        <EventInfo eventName='Event Name' category='wedding' price='120.56' date='21.10.21'/>
                        <EventInfo eventName='Event Name' category='wedding' price='120.56' date='21.10.21'/>
                        <EventInfo eventName='Event Name' category='wedding' price='120.56' date='21.10.21'/>
                        <EventInfo eventName='Event Name' category='wedding' price='120.56' date='21.10.21'/>
                        <EventInfo eventName='Event Name' category='wedding' price='120.56' date='21.10.21'/>
                        <EventInfo eventName='Event Name' category='wedding' price='120.56' date='21.10.21'/>
                        <EventInfo eventName='Event Name' category='wedding' price='120.56' date='21.10.21'/>
                        <EventInfo eventName='Event Name' category='wedding' price='120.56' date='21.10.21'/>
                    </div>
                </div>
            )}
            

            {!showPreferedEvent && (
                <div className='mb-20 mt-20'>
                    <Flex className='flex-col'>
                        <Flex className='items-center'>
                            <GoVerified size={25}/>
                            <SubHead className='text-30 pl-2 text-dark-green'>Select your preferred type of event</SubHead>
                        </Flex>
                        <div className='pl-8 text-20'>
                            <p>Select the type of event you'd like to plan.</p>
                        </div>
                    </Flex>
                    <div className='grid grid-cols-5 gap-10 ml-8 py-10'>
                        <EventCart src={EventImg1} alt='EventImg' name='wedding'/>
                        <EventCart src={EventImg2} alt='EventImg' name='wedding'/>
                        <EventCart src={EventImg3} alt='EventImg' name='wedding'/>
                        <EventCart src={EventImg4} alt='EventImg' name='wedding'/>
                        <EventCart src={EventImg5} alt='EventImg' name='wedding'/>
                    </div>
                    <Flex className='justify-center'>
                        <Button onClick={() => handlePreferedEvent(2)} className='bg-dark-green text-white px-50 mx-2'>Back</Button>
                        <Button onClick={() => handleCustomizeMenu(1)} className='bg-dark-green text-white px-50 mx-2'>Next</Button>
                    </Flex>
            </div>
            )}

            {!showCustomizeMenu && (
                <div className='mb-20 mt-20'>
                    <Flex className='flex-col justify-center items-center pb-10'>
                        <SubHead className='text-30 pl-2 text-dark-green'>Customize your menu</SubHead>
                        <p>Tailor your menu to your specific needs and preferences.</p>
                    </Flex>
                    <Flex className='items-center justify-between mt-3'>
                        <SubHead className='text-30 text-dark-green'>Starter</SubHead>
                        <p className='underline text-maroon-red'>See all</p>
                    </Flex>
                    <div className='grid grid-cols-5 gap-5 py-5'>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                    </div>
                    <Flex className='items-center justify-between mt-3'>
                        <SubHead className='text-30 text-dark-green'>Main Course</SubHead>
                        <p className='underline text-maroon-red'>See all</p>
                    </Flex>
                    <div className='grid grid-cols-5 gap-5 py-5'>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                    </div>
                    <Flex className='items-center justify-between mt-3'>
                        <SubHead className='text-30 text-dark-green'>Appetizer</SubHead>
                        <p className='underline text-maroon-red'>See all</p>
                    </Flex>
                    <div className='grid grid-cols-5 gap-5 py-5'>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                    </div>
                    <Flex className='items-center justify-between mt-3'>
                        <SubHead className='text-30 text-dark-green'>Cold Drinks</SubHead>
                        <p className='underline text-maroon-red'>See all</p>
                    </Flex>
                    <div className='grid grid-cols-5 gap-5 py-5'>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                    </div>
                    <Flex className='justify-center mt-5'>
                        <Button onClick={() => handleCustomizeMenu(2)} className='bg-dark-green text-white px-50 mx-2'>Back</Button>
                        <Button onClick={() => handleFullMenu(1)} className='bg-dark-green text-white px-50 mx-2'>Next</Button>
                    </Flex>
                </div>
            )}
            
            {!showFullMenu && (
                <div className='mt-20'>
                    <Flex className='items-center'>
                        <GoVerified size={25}/>
                        <SubHead className='text-30 pl-2 text-dark-green'>Select your preferred type of Cold Drinks</SubHead>
                    </Flex>
                    <div className='grid grid-cols-5 gap-5 py-5'>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                        <EventProduct src={Menu} alt='Menu' title='Chicken Parmigiana' info='lorem 30 lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30lorem 30' price='$ 199.50'/>
                    </div>
                    <Flex className='justify-center mt-5 mb-20'>
                        <Button onClick={() => handleFullMenu(2)} className='bg-dark-green text-white px-50 mx-2'>Back</Button>
                        <Button onClick={openPopup} className='bg-dark-green text-white px-50 mx-2'>Next</Button>
                    </Flex>
                </div>
            )}
        </Container>
    </>
  )
}

export default eventcatering