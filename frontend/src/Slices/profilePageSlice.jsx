import { createSlice } from "@reduxjs/toolkit";
import { deleteMyPost, editPost, fetchMyPosts } from "../Thunk/apiThunk";

const initialState = {
  posts: [],
  pageError: null,
};
const profilePageSlice = createSlice({
  name: "profilePage",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyPosts.fulfilled, (state, action) => {
        console.log(action.payload);
        state.posts = [];
        action.payload.map((post) => {
          console.log(post);
          state.posts.push({ data: post, postError: null });
        });
      })
      .addCase(fetchMyPosts.rejected, (state, action) => {
        state.pageError = action.payload.error;
      })
      .addCase(deleteMyPost.fulfilled, (state, action) => {
        console.log(action.payload);
        const postId = action.payload._id;
        state.posts = state.posts.filter((post) => post.data._id !== postId);
      })
      .addCase(deleteMyPost.rejected, (state, action) => {
        const index = state.posts.findIndex(
          (item) => item.data._id === action.payload.data,
        );
        state.posts[index].postError = action.payload.error;
      })
      .addCase(editPost.fulfilled, (state, action) => {
        const index = state.posts.findIndex(
          (item) => item.data._id === action.payload._id,
        );
        state.posts[index].data = action.payload;
      })
      .addCase(editPost.rejected, (state, action) => {
        const index = state.posts.findIndex(
          (item) => item.data._id === action.payload.data,
        );
        state.posts[index].postError = action.payload.error;
      });
  },
});
export const profilePageReducer = profilePageSlice.reducer;
export const {} = profilePageSlice.actions;
