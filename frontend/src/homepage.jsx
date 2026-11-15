import { useEffect } from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts, likePost, commentPost } from "./Thunk/apiThunk";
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
    <>
      <div
        key={post.data._id}
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          width: "850px",
          height: "380px",
          margin: "20px auto",
          border: "1px solid #d1d5db",
          borderRadius: "12px",
          overflow: "hidden",
          boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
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
          }}
        >
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              minHeight: 0,
              paddingRight: "8px",
            }}
          >
            <h3>{post.data.title}</h3>

            <p>{post.data.description}</p>

            <p>
              <strong>Posted by:</strong> {post.data.createdBy?.userName}
            </p>

            <small>
              {new Date(post.data.createdAt).toLocaleString("en-IN")}
            </small>
          </div>
          <div
            style={{
              borderTop: "1px solid #d1d5db",
              paddingTop: "12px",
              flexShrink: 0,
            }}
          >
            <button
              onClick={() => {
                dispatch(likePost({ _id: post.data._id }));
              }}
            >
              {like ? "DisLike" : "Like"}
            </button>

            <span style={{ marginLeft: "10px" }}>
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
          }}
        >
          <h3 style={{ marginTop: 0, flexShrink: 0 }}>Comments</h3>
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              minHeight: 0,
              paddingRight: "8px",
            }}
          >
            {post.data.comments?.map((comment) => (
              <div
                key={comment._id}
                style={{
                  backgroundColor: "#f9fafb",
                  padding: "12px",
                  borderRadius: "8px",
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
                border: "1px solid #d1d5db",
                borderRadius: "6px",
              }}
            />
            <button
              onClick={() => {
                dispatch(commentPost({ _id: post.data._id, comment: comment }));
              }}
            >
              Comment
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
export function Homepage() {
  const homePagePosts = useSelector((state) => state.homePage.posts);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchPosts());
  }, []);

  return (
    <>
      {homePagePosts.map((post) => (
        <HomePagecards key={post.data._id} post={post} />
      ))}
    </>
  );
}
