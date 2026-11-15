import { createSlice } from "@reduxjs/toolkit";
import { fetchLogs, fetchNotifications } from "../Thunk/apiThunk";
import { socket } from "../sockets/socketHandler";
const initialState = {
  userName: "",
  userId: "",
  allowUser: false,
  notificationData: [],
  activityLog: [],
};
const logReducer = {
  updateLogData: (state, action) => {
    console.log(action.payload);
    state.activityLog = action.payload;
  },
};
const notificationReducer = {
  updateNotifications: (state, action) => {
    console.log(action.payload);
    state.notificationData.push(action.payload);
  },
};
const userSlice = createSlice({
  name: "userData",
  initialState,
  reducers: { ...logReducer, ...notificationReducer },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLogs.fulfilled, (state, action) => {
        console.log(action.payload.data);
        state.activityLog = action.payload.data.activityLog;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        console.log(action.payload);
        state.notificationData = action.payload;
      });
  },
});
export const { updateLogData, updateNotifications } = userSlice.actions;
export const userReducer = userSlice.reducer;
