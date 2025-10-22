"use client"; 

import "./globals.css";
import Header from "@/app/components/layouts/header/header";
import Footer from "@/app/components/layouts/footer/footer";
import { Provider } from 'react-redux';
import store from '@/app/store.js';




export default function RootLayout({ children }) {
  return (
    
      <html lang="en">
        
      <body
        className={` antialiased bg-offwhite`}
      >
       <Provider store={store}>
        <Header/>
       
       {children}
       
         <Footer/>
         </Provider>
      </body>
       
    </html>
    
  );
}
