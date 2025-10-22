import { createSlice } from '@reduxjs/toolkit'

export const CartSlice = createSlice({
  name: 'cartSlice',
  initialState: {
    cartItem: [],
    quantity: 0,
  },
  reducers: {
    addtocart: (state, action) => {
      const find = state.cartItem.findIndex(item => item.ProductHead === action.payload.ProductHead);
      if (find >= 0) {
        state.cartItem[find].quantity += 1
      }
      else {
        state.cartItem.push(action.payload);
        console.log(action.payload)
      }
    },
    
    removefromcart: (state, action) => {
      state.cartItem = state.cartItem.filter(
        (item) => item.ProductHead !== action.payload.ProductHead
      )
    },
    Decrement:(state,action)=>{
      state.cartItem.map((item)=>{
        if(item.ProductHead===action.payload.ProductHead){
          if (item.quantity < 1) {
            item.quantity = 0;
          }
          else{
            item.quantity -= 1;
          }
        }
      })
    },
  
    Increment: (state, action) => {
      const find = state.cartItem.find(item => item.ProductHead === action.payload.ProductHead);
      if (find) {
        find.quantity += 1;
      }
    },
  },

 

})

// Action creators are generated for each case reducer function
export const { addtocart,removefromcart,Increment,Decrement } = CartSlice.actions

export default CartSlice.reducer

