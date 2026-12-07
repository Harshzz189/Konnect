import { configureStore } from "@reduxjs/toolkit";
import { homePageReducer } from "../Slices/homePageSlice";
import { profilePageReducer } from "../Slices/profilePageSlice";
import { userReducer } from "../Slices/userSlice";
import { errorReducer } from "../Slices/errorSlice";
const store = configureStore({
  reducer: {
    homePage: homePageReducer,
    profilePage: profilePageReducer,
    userData: userReducer,
    errors: errorReducer,
  },
});
export default store;
