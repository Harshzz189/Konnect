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
        display: "grid",
        gridTemplateColumns: launchForm
          ? "minmax(320px, 0.8fr) minmax(0, 2fr)"
          : "repeat(2, minmax(0, 1fr))",
        gridAutoRows: "minmax(420px, auto)",
        alignItems: "stretch",
        gap: "16px",
        padding: "12px",
        background: "#0A0A0A",
        color: "#F5F5F5",
        fontFamily:
          'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        boxSizing: "border-box",
        minWidth: 0,
        width: "100%",
      }}
    >
      <div
        key={post.data._id}
        style={{
          display: "grid",
          gridTemplateRows: "18% 27% minmax(0, 1fr) auto",
          width: "100%",
          height: "100%",
          minWidth: 0,
          minHeight: 0,
          border: "1px solid #303030",
          borderRadius: "12px",
          padding: "16px",
          background: "#111111",
          color: "#F5F5F5",
          boxShadow: "0 4px 12px rgba(0,0,0,0.18)",
          boxSizing: "border-box",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            minHeight: 0,
            overflowY: "auto",
            overflowX: "hidden",
            scrollbarWidth: "none",
            borderBottom: "1px solid #303030",
            paddingBottom: "10px",
          }}
        >
          <h3
            style={{
              fontSize: "20px",
              fontWeight: 650,
              margin: 0,
              overflowWrap: "anywhere",
              color: "#FFFFFF",
              lineHeight: 1.4,
            }}
          >
            {post.data.title}
          </h3>
        </div>
        <div
          style={{
            minHeight: 0,
            overflowY: "auto",
            overflowX: "hidden",
            scrollbarWidth: "none",
            padding: "12px 2px",
            borderBottom: "1px solid #303030",
          }}
        >
          <p
            style={{
              fontSize: "15px",
              lineHeight: 1.6,
              overflowWrap: "anywhere",
              color: "#D4D4D4",
              margin: 0,
            }}
          >
            <strong style={{ color: "#F5F5F5" }}>Description</strong>
            <br />
            {post.data.description}
          </p>
        </div>
        <div
          style={{
            minHeight: 0,
            overflowY: "auto",
            overflowX: "hidden",
            scrollbarWidth: "none",
            padding: "12px 2px",
          }}
        >
          {[
            ["Privacy", post.data.privacy],
            ["Visibility", post.data.visibility],
            ["Accessibility", post.data.accessibility],
          ].map(([label, value]) => (
            <div
              key={label}
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                marginBottom: "10px",
                fontSize: "14px",
                overflowWrap: "anywhere",
                borderBottom: "1px solid #252525",
                paddingBottom: "8px",
              }}
            >
              <span style={{ color: "#999999" }}>{label}</span>
              <span
                style={{
                  color: "#E5E5E5",
                  fontWeight: 600,
                  textAlign: "right",
                }}
              >
                {value}
              </span>
            </div>
          ))}
        </div>
        <div
          style={{
            paddingTop: "12px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            borderTop: "1px solid #303030",
          }}
        >
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              style={{
                flex: 1,
                padding: "11px 12px",
                borderRadius: "7px",
                border: "1px solid #444444",
                background: "#F5F5F5",
                color: "#111111",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: 600,
              }}
              onClick={() => {
                setLaunchForm((prev) => !prev);
              }}
            >
              Edit
            </button>

            <button
              style={{
                flex: 1,
                padding: "11px 12px",
                borderRadius: "7px",
                border: "1px solid #512626",
                background: "#251515",
                color: "#F87171",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: 600,
              }}
              onClick={() => {
                dispatch(deleteMyPost({ _id: post.data._id }));
                setAction("Delete");
              }}
            >
              Delete
            </button>
          </div>

          {post.postError ? (
            <p
              style={{
                color: "#F87171",
                fontSize: "13px",
                margin: 0,
                overflowWrap: "anywhere",
              }}
            >
              {post.postError}
            </p>
          ) : null}
        </div>
      </div>

      {launchForm ? (
        <div
          style={{
            minWidth: 0,
            width: "100%",
            height: "100%",
            minHeight: 0,
            alignSelf: "stretch",
            boxSizing: "border-box",
            overflow: "auto",
            scrollbarWidth: "none",
          }}
        >
          <UpdateForm post={post.data} setLaunchForm={setLaunchForm} />
        </div>
      ) : null}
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
        <div
          style={{
            width: "100%",
            minHeight: "260px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            padding: "32px 20px",
            background: "#111111",
            color: "#F5F5F5",
            border: "1px solid #303030",
            borderRadius: "12px",
            boxSizing: "border-box",
            textAlign: "center",
            fontFamily:
              'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          }}
        >
          <h3
            style={{
              margin: 0,
              fontSize: "19px",
              fontWeight: 650,
              color: "#FFFFFF",
            }}
          >
            No Posts Yet
          </h3>

          <p
            style={{
              margin: 0,
              maxWidth: "420px",
              fontSize: "14px",
              lineHeight: 1.7,
              color: "#999999",
            }}
          >
            You haven't created any posts yet. Your posts will appear here once
            you share something with the community.
          </p>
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
