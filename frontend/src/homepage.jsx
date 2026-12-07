import { useEffect } from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts, likePost, commentPost } from "./Thunk/apiThunk";
import { Notifications } from "./profile/notifications";
export function HomePagecards({ post }) {
  const [comment, setComment] = useState("");
  const [like, setlike] = useState(false);
  const postData = useSelector((state) =>
    state.homePage.posts.find(
      (Post) => Post.data._id.toString() === post.data._id.toString(),
    ),
  );
  const dispatch = useDispatch();
  return (
    <div style={{ overflowY: "auto" }}>
      <div
        key={post.data._id}
        style={{
          display: "grid",
          gridTemplateColumns: "55% 35%",
          height: "380px",
          border: "1px solid #d1d5db",
          borderRadius: "12px",
          overflow: "hidden",
          boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          border: "3px solid rgb(21, 237, 61)",
          padding: "4px",
        }}
      >
        <div
          style={{
            backgroundColor: "#f3f4f6",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            minHeight: 0,
            borderRight: "1px solid #d1d5db",
            border: "3px solid rgb(183, 21, 237)",
          }}
        >
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              minHeight: 0,
              paddingRight: "8px",
              outline: "3px solid yellow",
            }}
          >
            <h3 style={{ outline: "3px solid black" }}>{post.data.title}</h3>

            <p style={{ outline: "3px solid black" }}>
              {post.data.description}
            </p>

            <p style={{ outline: "3px solid black" }}>
              <strong>Posted by:</strong> {post.data.createdBy?.userName}
            </p>

            <small style={{ outline: "3px solid black" }}>
              {new Date(post.data.createdAt).toLocaleString("en-IN")}
            </small>
          </div>
          <div
            style={{
              borderTop: "1px solid #d1d5db",
              paddingTop: "12px",
              flexShrink: 0,
              outline: "3px solid pink",
            }}
          >
            <button
              style={{ outline: "3px solid black" }}
              onClick={() => {
                dispatch(likePost({ _id: post.data._id }));
              }}
            >
              {like ? "DisLike" : "Like"}
            </button>

            <span style={{ marginLeft: "10px", outline: "3px solid black" }}>
              {post.data.likes?.count || 0} Likes
            </span>
            {postData.postError ? <p>{postData.postError}</p> : ""}
          </div>
        </div>
        <div
          style={{
            backgroundColor: "#e5e7eb",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            minHeight: 0,
            outline: "3px solid lightBlue",
          }}
        >
          <h3
            style={{
              marginTop: 0,
              flexShrink: 0,
              outline: "3px dashed black",
            }}
          >
            Comments
          </h3>
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              minHeight: 0,
              paddingRight: "8px",
              outline: "3px dashed black",
            }}
          >
            {post.data.comments?.map((comment) => (
              <div
                key={comment._id}
                style={{
                  backgroundColor: "#f9fafb",
                  outline: "3px solid yellow",
                  marginBottom: "10px",
                }}
              >
                <p style={{ margin: "0 0 8px", overflowWrap: "anywhere" }}>
                  {comment.comment}
                </p>

                <strong style={{ color: "#4b5563" }}>{comment.userName}</strong>
                <p
                  style={{
                    fontSize: "12px",
                    color: "#6b7280",
                    marginBottom: 0,
                  }}
                >
                  {new Date(comment.time).toLocaleString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })}
                </p>
              </div>
            ))}
          </div>
          <div
            style={{
              outline: "3px solid green",
              borderTop: "1px solid #d1d5db",
              paddingTop: "12px",
              flexShrink: 0,
              display: "flex",
              gap: "8px",
            }}
          >
            <input
              onChange={(e) => {
                setComment(e.target.value);
              }}
              type="text"
              placeholder="Write a comment..."
              style={{
                flex: 1,
                minWidth: 0,
                padding: "9px",
                outline: "3px dashed pink",
                border: "1px solid #d1d5db",
                borderRadius: "6px",
              }}
            />
            <button
              style={{ outline: "3px solid orange" }}
              onClick={() => {
                dispatch(commentPost({ _id: post.data._id, comment: comment }));
              }}
            >
              Comment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export function Homepage() {
  const homePagePosts = useSelector((state) => state.homePage.posts);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchPosts());
  }, []);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "65% 35%",
        height: "750px",
        border: "solid 3px rgb(226, 53, 53)",
        padding: "4px",
        overflowY: "auto",
      }}
    >
      <div style={{ overflowY: "auto" }}>
        {homePagePosts.map((post) => (
          <HomePagecards key={post.data._id} post={post} />
        ))}
      </div>
      <div style={{ border: "3px solid rgb(21, 97, 237)", height: "500px" }}>
        <h1>Notifications</h1>
        <Notifications />
      </div>
    </div>
  );
}
