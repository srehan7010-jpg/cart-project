import { createSlice } from "@reduxjs/toolkit";

// Load saved cart when page refreshes
const savedCart = localStorage.getItem("trollyCart");
const initialState = savedCart ? JSON.parse(savedCart) : [];

const userSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addCart: (state, action) => {
      const existing = state.find((item) => item.id === action.payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
    },
    removeCart: (state, action) => {
      return state.filter((item) => item.id !== action.payload);
    },
    clearAllCart: () => {
      return [];
    },
  },
});

export const { addCart, removeCart, clearAllCart } = userSlice.actions;
export default userSlice.reducer;