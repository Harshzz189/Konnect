import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
import { Outlet } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { deleteMyPost, fetchMyPosts } from "../Thunk/apiThunk";
import { UpdateForm } from "./updateForm";
function PostCards({ post }) {
  const dispatch = useDispatch();
  const card = useSelector((state) =>
    state.profilePage.posts.find((Post) => Post.data._id === post.data._id),
  );
  const [launchForm, setLaunchForm] = useState(false);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "flex-start",
        flexWrap: "wrap",
        gap: "12px",
        padding: "12px",
      }}
    >
      <div
        key={post.data._id}
        style={{
          border: "1px solid #222222",
          borderRadius: "10px",
          padding: "18px",
          margin: "8px",
          width: "280px",
          boxShadow: "0 3px 8px rgba(0,0,0,0.08)",
          backgroundColor: "#ffffff",
          color: "#111111",
          boxSizing: "border-box",
        }}
      >
        <h3
          style={{
            fontSize: "18px",
            margin: "0 0 16px",
            overflowWrap: "anywhere",
            borderBottom: "1px solid #dddddd",
            paddingBottom: "10px",
          }}
        >
          {post.data.title}
        </h3>

        <p
          style={{
            fontSize: "14px",
            lineHeight: 1.5,
            overflowWrap: "anywhere",
          }}
        >
          <strong>Description:</strong> {post.data.description}
        </p>

        <p style={{ fontSize: "14px" }}>
          <strong>Privacy:</strong> {post.data.privacy}
        </p>

        <p style={{ fontSize: "14px" }}>
          <strong>Visibility:</strong> {post.data.visibility}
        </p>

        <p style={{ fontSize: "14px" }}>
          <strong>Accessibility:</strong> {post.data.accessibility}
        </p>

        <div
          style={{
            padding: "10px 2px 2px",
            display: "flex",
            gap: "8px",
            borderTop: "1px solid #dddddd",
          }}
        >
          <button
            style={{
              padding: "8px 16px",
              borderRadius: "5px",
              border: "1px solid #111111",
              background: "#ffffff",
              color: "#111111",
              cursor: "pointer",
              fontWeight: "500",
            }}
            onClick={() => {
              setLaunchForm((prev) => !prev);
            }}
          >
            Edit
          </button>

          <button
            style={{
              padding: "8px 16px",
              borderRadius: "5px",
              border: "1px solid #111111",
              background: "#111111",
              color: "#ffffff",
              cursor: "pointer",
              fontWeight: "500",
            }}
            onClick={() => {
              dispatch(deleteMyPost({ _id: post.data._id }));
              setAction("Delete");
            }}
          >
            Delete
          </button>

          {post.postError ? <p>{post.postError}</p> : ""}
        </div>
      </div>

      {launchForm ? (
        <div>
          <UpdateForm post={post.data} setLaunchForm={setLaunchForm} />
        </div>
      ) : (
        ""
      )}
    </div>
  );
}
export function ProfilePage() {
  const dispatch = useDispatch();
  const myPosts = useSelector((state) => state.profilePage.posts);
  const pageError = useSelector((state) => state.profilePage.pageError);
  useEffect(() => {
    dispatch(fetchMyPosts());
  }, []);
  return (
    <>
      {pageError ? <p>{pageError}</p> : ""}
      {myPosts.length === 0 ? (
        <div>
          <p>You Havent Created Anything s</p>
        </div>
      ) : (
        myPosts.map((post) => {
          return <PostCards post={post} key={post.data._id} />;
        })
      )}
      <Outlet />
    </>
  );
}
