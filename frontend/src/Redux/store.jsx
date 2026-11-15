import { configureStore } from "@reduxjs/toolkit";
import { homePageReducer } from "../Slices/homePageSlice";
import { profilePageReducer } from "../Slices/profilePageSlice";
import { userReducer } from "../Slices/userSlice";
const store = configureStore({
  reducer: {
    homePage: homePageReducer,
    profilePage: profilePageReducer,
    userData: userReducer,
  },
});
export default store;
