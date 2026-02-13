import { createSlice } from "@reduxjs/toolkit";

const savedCart = localStorage.getItem("cartItems");

const initialState = {
  items: savedCart ? JSON.parse(savedCart) : [],
};

const CartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const exist = state.items.find((item1) => item1.id === product.id);

      if (exist) {
        exist.quantity += 1;
      } else {
        state.items.push({
          ...product,
          quantity: 1,
        });
      }


      localStorage.setItem("cartItems", JSON.stringify(state.items));
    },

    removeCart: (state, action) => {
      const id = action.payload;
      const exist = state.items.find((item2) => item2.id === id);

      if (exist.quantity > 1) {
        exist.quantity -= 1;
      } else {
        state.items = state.items.filter((item3) => item3.id !== id);
      }

   
      localStorage.setItem("cartItems", JSON.stringify(state.items));
    },
  },
});

export const { addToCart, removeCart } = CartSlice.actions;
export default CartSlice.reducer;
