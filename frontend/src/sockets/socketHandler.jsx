import { useEffect } from "react";
import { io } from "socket.io-client";
import { useDispatch, useSelector } from "react-redux";

import {
  deletePostSocket,
  handleNewPost,
  likeSocket,
  updateEditedPost,
  updatePostComment,
} from "../Slices/homePageSlice";

import { updateLogData, updateNotifications } from "../Slices/userSlice";

import { displaySuccess } from "../Slices/errorSlice";

export const socket = io(import.meta.env.VITE_API_URL, {
  withCredentials: true,
  autoConnect: false,
});

export function SocketHandler() {
  const dispatch = useDispatch();
  const userId = useSelector((state) => state.userData.userId);

  useEffect(() => {
    function joinUserRoom() {
      if (userId) {
        socket.emit("joinRoom", userId);
        console.log("Joined user room:", userId);
      }
    }

    function updateDislike(values) {
      dispatch(likeSocket(values));
    }

    function updateLike(values) {
      dispatch(likeSocket(values));
    }

    function editedPost(values) {
      dispatch(updateEditedPost(values));
    }

    function deletePostBySocket(values) {
      dispatch(deletePostSocket(values));
    }

    function updateCommentedPost(values) {
      dispatch(updatePostComment(values));
    }

    function updateLogs(values) {
      dispatch(updateLogData(values));
    }

    function updateUserNotifications(values) {
      dispatch(updateNotifications(values));
      dispatch(displaySuccess({ success: values?.data }));
    }

    function updateNewPost(values) {
      dispatch(handleNewPost(values));
    }

    socket.on("connect", joinUserRoom);

    socket.on("updateDislikeFE", updateDislike);
    socket.on("updateLikeFE", updateLike);
    socket.on("editedPostFE", editedPost);
    socket.on("deletedPostFE", deletePostBySocket);
    socket.on("updateCommentFE", updateCommentedPost);
    socket.on("createPostFE", updateNewPost);
    socket.on("updateLogsFE", updateLogs);
    socket.on("updateNotificationsFE", updateUserNotifications);

    if (!socket.connected) {
      socket.connect();
    } else {
      joinUserRoom();
    }

    return () => {
      socket.off("connect", joinUserRoom);

      socket.off("updateDislikeFE", updateDislike);
      socket.off("updateLikeFE", updateLike);
      socket.off("editedPostFE", editedPost);
      socket.off("deletedPostFE", deletePostBySocket);
      socket.off("updateCommentFE", updateCommentedPost);
      socket.off("createPostFE", updateNewPost);
      socket.off("updateLogsFE", updateLogs);
      socket.off("updateNotificationsFE", updateUserNotifications);
    };
  }, [dispatch, userId]);

  return null;
}
