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
    console.log(action.payload);
    state.activityLog = action.payload;
  },
};
const updateUser = {
  currentUser: (state, action) => {
    console.log(action.payload);
    state.userName = action.payload.userName;
    state.userId = action.payload._id;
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
  reducers: { ...logReducer, ...notificationReducer, ...updateUser },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLogs.fulfilled, (state, action) => {
        console.log(action.payload.data);
        state.activityLog = action.payload.data.activityLog;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.notificationData = action.payload;
      });
  },
});
export const { updateLogData, updateNotifications, currentUser } =
  userSlice.actions;
export const userReducer = userSlice.reducer;
