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
    <div style={{ display: "flex", flexDirection: "row" }}>
      <div
        key={post.data._id}
        style={{
          border: "1px solid #ccc",
          borderRadius: "10px",
          padding: "16px",
          margin: "12px",
          width: "280px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        <h3>{post.data.title}</h3>
        <p>
          <strong>Description:</strong> {post.data.description}
        </p>
        <p>
          <strong>Privacy:</strong> {post.data.privacy}
        </p>
        <p>
          <strong>Visibility:</strong> {post.data.visibility}
        </p>
        <p>
          <strong>Accessibility:</strong> {post.data.accessibility}
        </p>
        <div>
          <button
            onClick={() => {
              setLaunchForm((prev) => !prev);
            }}
          >
            Edit
          </button>
          <button
            onClick={() => {
              dispatch(deleteMyPost({ _id: post.data._id }));
              setAction("Delete");
            }}
          >
            Delete
          </button>
          {post.postError ? <p>post.postError</p> : ""}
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
