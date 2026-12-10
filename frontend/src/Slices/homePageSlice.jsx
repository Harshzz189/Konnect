import { createSlice } from "@reduxjs/toolkit";
import { commentPost, fetchPosts, likePost } from "../Thunk/apiThunk";
import { socket } from "../sockets/socketHandler";
export const handleNewPost = (post) => (dispatch, getState) => {
  const state = getState();
  const userId = state.userData.userId;

  const isUsersPost = post.visibleTo?.includes(userId);

  if (post.visibility === "Everyone" || isUsersPost) {
    socket.emit("joinRoom", post._id);
    dispatch(newPost(post));
  }
};
const initialState = {
  posts: [],
  pageError: null,
};
const likeReducers = {
  likeSocket: (state, action) => {
    const index = state.posts.findIndex(
      (item) => item.data._id === action.payload._id,
    );
    state.posts[index].data.likes = action.payload.likes;
  },
};
const postEditReducers = {
  updateEditedPost: (state, action) => {
    const index = state.posts.findIndex(
      (item) => item.data._id === action.payload._id,
    );
    state.posts[index].data = action.payload;
  },
  deletePostSocket: (state, action) => {
    state.posts = state.posts.filter(
      (item) => item.data._id !== action.payload._id,
    );
  },
  updatePostComment: (state, action) => {
    const index = state.posts.findIndex(
      (item) => item.data._id === action.payload._id,
    );
    state.posts[index].data.comments = action.payload.comments;
  },
  newPost: (state, action) => {
    const alreadyExists = state.posts.some(
      (item) => item.data._id === action.payload._id,
    );

    if (!alreadyExists) {
      console.log(action.payload);
      state.posts.unshift({
        data: action.payload,
        postError: null,
      });
    }
  },
};
const homePageSlice = createSlice({
  initialState,
  name: "homePage",
  reducers: { ...likeReducers, ...postEditReducers },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state, action) => {})
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.posts = [];
        state.pageError = null;
        action.payload.data.map((post) => {
          state.posts.push({
            data: post,
            postError: null,
          });
        });
        state.posts.map((post) => {
          socket.emit("joinRoom", post.data._id);
        });
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.pageError = action.payload.error;
      })
      .addCase(commentPost.fulfilled, (state, action) => {
        console.log(action.payload);
        const postId = action.payload.data._id;
        const index = state.posts.findIndex(
          (post) => post.data._id.toString() === postId.toString(),
        );
        state.posts[index].data.comments = action.payload.data.comments;
        state.posts[index].postError = null;
      })
      .addCase(commentPost.rejected, (state, action) => {
        const index = state.posts.findIndex(
          (item) => item.data._id === action.payload.data,
        );
        state.posts[index].postError = action.payload.error;
      })
      .addCase(likePost.fulfilled, (state, action) => {
        const postId = action.payload._id;
        const likesCount = action.payload.likes.count;
        const usersId = action.payload.likes.usersId;
        const index = state.posts.findIndex(
          (post) => post.data._id.toString() === postId.toString(),
        );
        state.posts[index].data.likes.count = likesCount;
        state.posts[index].data.likes.usersId = usersId;
        state.posts[index].postError = null;
      })
      .addCase(likePost.rejected, (state, action) => {
        const index = state.posts.findIndex(
          (item) => item.data._id === action.payload.data,
        );
        state.posts[index].postError = action.payload.error;
      });
  },
});

export const homePageReducer = homePageSlice.reducer;
export const {
  likeSocket,
  updateEditedPost,
  deletePostSocket,
  updatePostComment,
  newPost,
} = homePageSlice.actions;
