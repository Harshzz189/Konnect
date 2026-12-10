import { createSlice } from "@reduxjs/toolkit";
import { fetchLogs, fetchNotifications } from "../Thunk/apiThunk";
const initialState = {
  userName: "",
  userId: "",
  allowUser: false,
  notificationData: [],
  activityLog: [],
};
const logReducer = {
  updateLogData: (state, action) => {
    state.activityLog = action.payload;
  },
};
const updateUser = {
  currentUser: (state, action) => {
    state.userId = action.payload;
  },
};
const notificationReducer = {
  updateNotifications: (state, action) => {
    state.notificationData.unshift(action.payload);
  },
};
const userSlice = createSlice({
  name: "userData",
  initialState,
  reducers: { ...logReducer, ...notificationReducer, ...updateUser },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLogs.fulfilled, (state, action) => {
        state.activityLog = action.payload.data;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.notificationData = action.payload;
      });
  },
});
export const { updateLogData, updateNotifications, currentUser } =
  userSlice.actions;
export const userReducer = userSlice.reducer;
