import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  error: "",
  success: "",
  mount: false,
};

const getError = {
  displayError: (state, action) => {
    state.success = "";
    state.error = action.payload.error.error;
    state.mount = true;
  },
  removeError: (state, action) => {
    state.error = "";
    state.success = "";
    state.mount = false;
  },
  displaySuccess: (state, action) => {
    console.log(action.payload);
    state.error = "";
    state.success = action.payload.success;
    state.mount = true;
  },
};
const errorSlice = createSlice({
  name: "errors",
  initialState,
  reducers: { ...getError },
});
export const { displayError, removeError, displaySuccess } = errorSlice.actions;
export const errorReducer = errorSlice.reducer;
