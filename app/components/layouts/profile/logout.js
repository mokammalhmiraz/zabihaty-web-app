import React, { useContext } from "react";
import Flex from '@/app/components/common/flex'
import SubHead from '@/app/components/headers/sub-head'
import Button from '@/app/components/common/button'
import { IoIosClose } from "react-icons/io"
import { AuthContext } from "@/app/auth/context/AuthContext";

const logout = ({onClose}) => {
    const user = JSON.parse(localStorage.getItem("user"));
    const { logout } = useContext(AuthContext);

    const handlelogout = () => {
        localStorage.removeItem("user");
        logout();
        window.location.href = "/";
    };
    return (
        <>
            <div className='bg-white py-5 rounded-lg w-full'>
                <div className='px-5 pb-5'>
                    <IoIosClose onClick={onClose} size={25}/>
                    <SubHead className='text-25 text-center'>
                        Logout 
                        Confirmation
                    </SubHead>
                    <p className='text-center'>Are you sure you want to log out?</p>
                </div>
                <Flex className='justify-center'>
                    <Button onClick={() => handlelogout()} className='bg-dark-green text-white ml-3'>
                        Log Out
                    </Button>
                </Flex>
            </div>
        </>
    )
}

export default logout