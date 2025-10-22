import React from 'react'
import Navbar from '@/app/components/layouts/header/navbar'
import Top from '@/app/components/layouts/header/top'
import Head from '@/app/components/layouts/header/head'

const Header = () => {
  return (
    <>
        <Top/>
        <Head/>
        <Navbar/>
    </>
  )
}

export default Header