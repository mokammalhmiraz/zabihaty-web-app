import { configureStore } from '@reduxjs/toolkit'
import  CartSlice from '@/app/redux/cartSlice'
import eventCartSlice from '@/app/redux/eventcartSlice'
export default configureStore({
  reducer: {
    
    // breadcrumb:Breadcrumbslice,
    cart:CartSlice,
    eventcart:eventCartSlice,
  },
})