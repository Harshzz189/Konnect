import { useEffect } from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts, likePost, commentPost } from "./Thunk/apiThunk";
import { Notifications } from "./profile/notifications";
export function HomePagecards({ post }) {
  const [comment, setComment] = useState("");
  const userData = useSelector((state) => state.userData);
  const postData = useSelector((state) =>
    state.homePage.posts.find(
      (Post) => Post.data._id.toString() === post.data._id.toString(),
    ),
  );
  const like = postData.data.likes.usersId.find(
    (id) => id.toString() === userData.userId.toString(),
  );
  console.log(postData.data.likes.usersId, userData.userId, userData.userName);
  const dispatch = useDispatch();
  return (
    <div>
      <div
        key={post.data._id}
        style={{
          display: "grid",
          gridTemplateColumns: "55% 45%",
          height: "380px",
          borderRadius: "12px",
          overflow: "hidden",
          padding: "4px",
          backgroundColor: "#212121",
          color: "#ECECEC",
          boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
          fontFamily:
            'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          fontSize: "15px",
          lineHeight: 1.6,
        }}
      >
        <div
          style={{
            backgroundColor: "#212121",
            padding: "16px",
            display: "flex",
            flexDirection: "column",
            minHeight: 0,
            borderRight: "1px solid #424242",
          }}
        >
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              overflowX: "hidden",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              minHeight: 0,
              paddingRight: "8px",
            }}
          >
            <h3
              style={{
                fontSize: "18px",
                fontWeight: 600,
                margin: "0 0 12px",
                overflowWrap: "anywhere",
                color: "#ECECEC",
              }}
            >
              {post.data.title}
            </h3>

            <p
              style={{
                lineHeight: 1.6,
                overflowWrap: "anywhere",
                color: "#ECECEC",
              }}
            >
              {post.data.description}
            </p>

            <p style={{ fontSize: "14px", color: "#B4B4B4" }}>
              <strong style={{ color: "#ECECEC" }}>Posted by:</strong>{" "}
              {post.data.createdBy?.userName}
            </p>

            <small style={{ color: "#8E8E8E", fontSize: "12px" }}>
              {new Date(post.data.createdAt).toLocaleString("en-IN")}
            </small>
          </div>

          <div
            style={{
              borderTop: "1px solid #424242",
              paddingTop: "12px",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <button
              style={{
                background: "#ECECEC",
                color: "#171717",
                border: "1px solid #ECECEC",
                padding: "7px 14px",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: 500,
              }}
              onClick={() => {
                dispatch(likePost({ _id: post.data._id }));
              }}
            >
              {like ? "DisLike" : "Like"}
            </button>

            <span
              style={{ marginLeft: "10px", color: "#B4B4B4", fontSize: "14px" }}
            >
              {post.data.likes?.count || 0} Likes
            </span>
          </div>
        </div>

        <div
          style={{
            backgroundColor: "#171717",
            display: "grid",
            gridTemplateRows: "45px minmax(0, 1fr) 60px",
            minHeight: 0,
            padding: "8px",
          }}
        >
          <h3
            style={{
              margin: 0,
              flexShrink: 0,
              fontSize: "17px",
              fontWeight: 600,
              color: "#ECECEC",
              borderBottom: "1px solid #424242",
              paddingBottom: "8px",
            }}
          >
            Comments
          </h3>

          <div
            className="hide-scrollbar"
            style={{
              overflowY: "auto",
              minHeight: 0,
              padding: "8px 5px",
            }}
          >
            {post.data.comments?.map((comment) => (
              <div
                key={comment._id}
                style={{
                  backgroundColor: "#212121",
                  marginBottom: "10px",
                  padding: "10px",
                  border: "1px solid #424242",
                  borderRadius: "8px",
                  overflowWrap: "anywhere",
                }}
              >
                <p
                  style={{
                    margin: "0 0 8px",
                    lineHeight: 1.5,
                    color: "#ECECEC",
                    fontSize: "14px",
                  }}
                >
                  {comment.comment}
                </p>

                <strong style={{ color: "#B4B4B4", fontSize: "13px" }}>
                  {comment.userName}
                </strong>

                <p
                  style={{
                    fontSize: "12px",
                    color: "#8E8E8E",
                    marginBottom: 0,
                    marginTop: "4px",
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
              borderTop: "1px solid #424242",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              gap: "8px",
              width: "100%",
              paddingTop: "8px",
              minWidth: 0,
            }}
          >
            <input
              onChange={(e) => {
                setComment(e.target.value);
              }}
              value={comment}
              type="text"
              placeholder="Write a comment..."
              style={{
                flex: 1,
                minWidth: 0,
                padding: "9px",
                border: "1px solid #424242",
                borderRadius: "8px",
                background: "#2A2A2A",
                color: "#ECECEC",
                boxSizing: "border-box",
                fontSize: "14px",
              }}
            />

            <button
              style={{
                minWidth: "40px",
                background: "#ECECEC",
                color: "#171717",
                border: "1px solid #ECECEC",
                borderRadius: "6px",
                padding: "8px",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: 500,
              }}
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
        padding: "4px",
      }}
    >
      <div className="hide-scrollbar" style={{ overflowY: "auto" }}>
        {homePagePosts.map((post) => (
          <HomePagecards key={post.data._id} post={post} />
        ))}
      </div>
      <div>
        <h1>Notifications</h1>
        <div
          className="hide-scrollbar"
          style={{
            height: "650px",
            overflowY: "auto",
            overflowX: "hidden",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          <Notifications />
        </div>
      </div>
    </div>
  );
}
