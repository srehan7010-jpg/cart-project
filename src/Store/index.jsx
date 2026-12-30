import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./Slice/UserSlice";

const store = configureStore({
  reducer: {
    cart: userSlice,
  },
});

// Every time cart changes, save to LocalStorage
store.subscribe(() => {
  localStorage.setItem("trollyCart", JSON.stringify(store.getState().cart));
});

export default store;