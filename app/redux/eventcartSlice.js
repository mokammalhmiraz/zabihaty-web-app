import { createSlice } from '@reduxjs/toolkit';

export const eventCartSlice = createSlice({
  name: 'eventcartSlice',
  initialState: {
    eventcartItem: [],
    quantity: 0,
  },
  reducers: {
    addtoeventcart: (state, action) => {
    
      const find = state.eventcartItem.findIndex(item =>  item.ProductHead === action.payload.ProductHead);
      if (find >= 0) {
        state.eventcartItem[find].quantity += 1;
      } else {
        state.eventcartItem.push(action.payload);
      }
    },
    removefromeventcart: (state, action) => {
      state.eventcartItem = state.eventcartItem.filter(
        (item) => item.ProductHead !== action.payload.ProductHead
      );
    },
    Decrement: (state, action) => {
      state.eventcartItem.map((item) => {
        if (item.ProductHead === action.payload.ProductHead) {
          if (item.quantity < 1) {
            item.quantity = 0;
          }
          else{
            item.quantity -= 1;
          }
        }
      });
    },
    Increment: (state, action) => {
      const find = state.eventcartItem.find(item => item.ProductHead === action.payload.ProductHead);
      if (find) {
        find.quantity += 1;
      }
    },
  },
});

export const { addtoeventcart, removefromeventcart, Increment, Decrement } = eventCartSlice.actions;

export default eventCartSlice.reducer;




