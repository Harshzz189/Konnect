import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "./axios";
import { displayError, displaySuccess } from "../Slices/errorSlice";
import { currentUser } from "../Slices/userSlice";
export const fetchLogs = createAsyncThunk(
  "fetch/userLogs",
  async (values, thunkAPI) => {
    try {
      const response = await axiosInstance.get("/getLogs", {
        withCredentials: true,
      });
      return response.data;
    } catch (err) {
      thunkAPI.dispatch(
        displayError({ error: err?.response?.data || "Fetching Logs Failed" }),
      );
      console.log(err.message);
      return thunkAPI.rejectWithValue(err.response.data);
    }
  },
);
export const fetchPosts = createAsyncThunk(
  "get/homepage",
  async (values, thunkAPI) => {
    try {
      const response = await axiosInstance.get("/getTasks", {
        withCredentials: true,
      });
      console.log(response.data.data);
      thunkAPI.dispatch(currentUser(response.data.data.id));
      return response.data.data;
    } catch (err) {
      console.log(err.message);
      thunkAPI.dispatch(
        displayError({ error: err?.response?.data || "Fetching Posts Failed" }),
      );
      return thunkAPI.rejectWithValue(err.response.data);
    }
  },
);
export const commentPost = createAsyncThunk(
  "send/comment",
  async (values, thunkAPI) => {
    try {
      const response = await axiosInstance.post(
        `/commentPost/${values._id}`,
        values,
        { withCredentials: true },
      );
      thunkAPI.dispatch(displaySuccess({ success: "Successfully Commented" }));
      return response.data;
    } catch (err) {
      console.log(err.message);
      thunkAPI.dispatch(
        displayError({ error: err?.response?.data || "Comment was Failed" }),
      );
      return thunkAPI.rejectWithValue(err.response.data);
    }
  },
);
export const likePost = createAsyncThunk(
  "like/post",
  async (values, thunkAPI) => {
    try {
      const response = await axiosInstance.post(
        `/likePost/${values._id}`,
        values,
        { withCredentials: true },
      );
      thunkAPI.dispatch(displaySuccess({ success: "Like was updated" }));
      return response.data.data;
    } catch (err) {
      console.log(err.message);
      thunkAPI.dispatch(
        displayError({ error: err?.response?.data || "Post Like Failed" }),
      );
      return thunkAPI.rejectWithValue(err.response.data);
    }
  },
);
export const fetchMyPosts = createAsyncThunk(
  "get/myPosts",
  async (values, thunkAPI) => {
    try {
      const response = await axiosInstance.get("/myTasks", {
        withCredentials: true,
      });
      return response.data.data;
    } catch (err) {
      console.log(err.message);
      thunkAPI.dispatch(
        displayError({
          error: err?.response?.data || "Fetching Your Data Failed",
        }),
      );
      return thunkAPI.rejectWithValue(err.response.data);
    }
  },
);
export const deleteMyPost = createAsyncThunk(
  "fetch/myPosts",
  async (values, thunkAPI) => {
    try {
      const response = await axiosInstance.post(
        `/deletePost/${values._id}`,
        values,
        {
          withCredentials: true,
        },
      );
      thunkAPI.dispatch(displaySuccess({ success: "Post Deleted" }));
      return response.data.data;
    } catch (err) {
      console.log(err.message);
      thunkAPI.dispatch(
        displayError({ error: err?.response?.data || "Post Deletion  Failed" }),
      );
      return thunkAPI.rejectWithValue(err.response.data);
    }
  },
);
export const createPost = createAsyncThunk(
  "create/newPost",
  async (values, thunkAPI) => {
    try {
      console.log(values);
      const response = await axiosInstance.post("/createPost", values, {
        withCredentials: true,
      });
      if (response.data.error) {
        let string = "";
        response.data.error.map((item) => {
          string += ` ${item}`;
        });
        console.log({ ...string });
        thunkAPI.dispatch(
          displaySuccess({
            success: `Post Edited following Usernames${string}  didnt exist/already assinged  `,
          }),
        );
      } else {
        thunkAPI.dispatch(displaySuccess({ success: "Post Edited" }));
      }
      return response.data.data;
    } catch (err) {
      console.log(err.message);
      thunkAPI.dispatch(
        displayError({ error: err?.response?.data || "Post Creation Failed" }),
      );
      return thunkAPI.rejectWithValue(err.response.data);
    }
  },
);
export const editPost = createAsyncThunk(
  "edit/myTasks",
  async (values, thunkAPI) => {
    try {
      console.log(values);
      const response = await axiosInstance.post(
        `/editPost/${values._id}`,
        values,
        {
          withCredentials: true,
        },
      );
      console.log(response.data.error);
      if (response.data.error) {
        let string = "";
        response.data.error.map((item) => {
          string += ` ${item}`;
        });
        console.log({ ...string });
        thunkAPI.dispatch(
          displaySuccess({
            success: `Post Edited following Usernames${string}  didnt exist/already assinged  `,
          }),
        );
      } else {
        thunkAPI.dispatch(displaySuccess({ success: "Post Edited" }));
      }

      return response.data.data;
    } catch (err) {
      console.log(err.message);
      thunkAPI.dispatch(
        displayError({ error: err?.response?.data || "Post Editing Failed" }),
      );
      return thunkAPI.rejectWithValue(err.response.data);
    }
  },
);
export const fetchNotifications = createAsyncThunk(
  "fetch/notifications",
  async (values, thunkAPI) => {
    try {
      const response = await axiosInstance.get("/getNotifications", {
        withCredentials: true,
      });
      console.log(response.data);
      return response.data.data;
    } catch (err) {
      thunkAPI.dispatch(
        displayError({
          error: err?.response?.data || "Notifications Fetching Failed",
        }),
      );
      return thunkAPI.rejectWithValue(err.response.data || err.message);
    }
  },
);
