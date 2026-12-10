import { useEffect } from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts, likePost, commentPost } from "./Thunk/apiThunk";
import { Notifications } from "./profile/notifications";
export function HomePagecards({ post }) {
  const [comment, setComment] = useState("");
  const userData = useSelector((state) => state.userData);
  console.log(userData);
  const postData = useSelector((state) =>
    state.homePage.posts.find(
      (Post) => Post.data._id.toString() === post.data._id.toString(),
    ),
  );
  console.log(post.data);
  const like = postData.data.likes.usersId.find(
    (id) => id.toString() === userData.userId.toString(),
  );
  console.log(postData.data.likes.usersId, userData.userId, userData.userName);
  const dispatch = useDispatch();
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        minWidth: 0,
        minHeight: 0,
      }}
    >
      <div
        key={post.data._id}
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.15fr) minmax(0, 0.9fr)",
          width: "100%",
          height: "100%",
          minHeight: 0,
          minWidth: 0,
          borderRadius: "12px",
          overflow: "hidden",
          backgroundColor: "#0A0A0A",
          color: "#F5F5F5",
          border: "1px solid #303030",
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          fontFamily:
            'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          fontSize: "14px",
          lineHeight: 1.6,
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateRows: "76px minmax(0, 1fr) 64px 54px",
            minHeight: 0,
            minWidth: 0,
            padding: "14px",
            gap: "8px",
            backgroundColor: "#111111",
            borderRight: "1px solid #303030",
            boxSizing: "border-box",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              minHeight: 0,
              overflowY: "auto",
              overflowX: "hidden",
              paddingRight: "5px",
            }}
          >
            <h3
              style={{
                fontSize: "18px",
                fontWeight: 650,
                margin: 0,
                overflowWrap: "anywhere",
                color: "#FFFFFF",
                lineHeight: 1.4,
                letterSpacing: "-0.3px",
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
              paddingRight: "8px",
              borderTop: "1px solid #252525",
              paddingTop: "12px",
              boxSizing: "border-box",
            }}
          >
            <p
              style={{
                lineHeight: 1.7,
                overflowWrap: "anywhere",
                color: "#D4D4D4",
                margin: 0,
              }}
            >
              {post.data.description}
            </p>
          </div>
          <div
            style={{
              borderTop: "1px solid #303030",
              paddingTop: "8px",
              minHeight: 0,
              overflow: "hidden",
              boxSizing: "border-box",
            }}
          >
            <p
              style={{
                fontSize: "12px",
                color: "#A3A3A3",
                margin: "0 0 4px",
              }}
            >
              <strong style={{ color: "#EAEAEA", fontWeight: 600 }}>
                Posted by:
              </strong>{" "}
              {post.data.userName}
            </p>

            <small
              style={{
                color: "#888888",
                fontSize: "11px",
              }}
            >
              {new Date(post.data.createdAt).toLocaleString("en-IN")}
            </small>
          </div>
          <div
            style={{
              borderTop: "1px solid #333333",
              paddingTop: "7px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              minWidth: 0,
              boxSizing: "border-box",
            }}
          >
            <button
              aria-label={like ? "Unlike post" : "Like post"}
              title={like ? "Unlike" : "Like"}
              onClick={() => {
                dispatch(likePost({ _id: post.data._id }));
              }}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "40px",
                height: "36px",
                background: "transparent",
                color: like ? "#EC4899" : "#A3A3A3",
                border: "1px solid #333333",
                borderRadius: "8px",
                cursor: "pointer",
                flexShrink: 0,
                transition: "color 0.2s ease",
              }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill={like ? "#EC4899" : "none"}
                stroke={like ? "#EC4899" : "currentColor"}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
              </svg>
            </button>

            <span
              style={{
                color: "#A3A3A3",
                fontSize: "12px",
                whiteSpace: "nowrap",
              }}
            >
              {post.data.likes?.count || 0} likes
            </span>
          </div>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateRows: "42px minmax(0, 1fr) 58px",
            minHeight: 0,
            minWidth: 0,
            padding: "10px",
            backgroundColor: "#0D0D0D",
            boxSizing: "border-box",
            overflow: "hidden",
          }}
        >
          <h3
            style={{
              margin: 0,
              fontSize: "15px",
              fontWeight: 650,
              color: "#F5F5F5",
              borderBottom: "1px solid #333333",
              paddingBottom: "9px",
            }}
          >
            Comments
          </h3>
          <div
            className="hide-scrollbar"
            style={{
              overflowY: "auto",
              overflowX: "hidden",
              minHeight: 0,
              padding: "8px 3px",
              boxSizing: "border-box",
            }}
          >
            {post.data.comments?.length > 0 ? (
              post.data.comments.map((comment) => (
                <div
                  key={comment._id}
                  style={{
                    backgroundColor: "#181818",
                    marginBottom: "10px",
                    padding: "12px",
                    border: "1px solid #333333",
                    borderRadius: "9px",
                    overflowWrap: "anywhere",
                    boxSizing: "border-box",
                  }}
                >
                  <p
                    style={{
                      margin: "0 0 10px",
                      lineHeight: 1.55,
                      color: "#E8E8E8",
                      fontSize: "13px",
                    }}
                  >
                    {comment.comment}
                  </p>

                  <strong
                    style={{
                      color: "#C4C4C4",
                      fontSize: "12px",
                      fontWeight: 600,
                    }}
                  >
                    {comment.userName}
                  </strong>

                  <p
                    style={{
                      fontSize: "11px",
                      color: "#858585",
                      marginBottom: 0,
                      marginTop: "5px",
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
              ))
            ) : (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  height: "100%",
                  textAlign: "center",
                  padding: "20px",
                  color: "#777",
                }}
              >
                <h3
                  style={{
                    fontFamily: "Georgia, serif",
                    fontStyle: "italic",
                    fontWeight: 400,
                    color: "#D4D4D4",
                    fontSize: "20px",
                    margin: "0 0 8px",
                  }}
                >
                  No comments yet.
                </h3>
              </div>
            )}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              minWidth: 0,
              height: "58px",
              borderTop: "1px solid #333333",
              paddingTop: "8px",
              boxSizing: "border-box",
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
                width: 0,
                minWidth: 0,
                padding: "9px 10px",
                border: "1px solid #383838",
                borderRadius: "7px",
                background: "#191919",
                color: "#F5F5F5",
                boxSizing: "border-box",
                fontSize: "12px",
                outline: "none",
              }}
            />

            <button
              style={{
                flexShrink: 0,
                background: "#F5F5F5",
                color: "#111111",
                border: "1px solid #F5F5F5",
                borderRadius: "7px",
                padding: "9px 10px",
                cursor: "pointer",
                fontSize: "12px",
                fontWeight: 600,
                whiteSpace: "nowrap",
              }}
              onClick={() => {
                dispatch(commentPost({ _id: post.data._id, comment: comment }));
                setComment("");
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
        gridTemplateColumns: "minmax(0, 1.8fr) minmax(0, 1fr)",
        height: "100%",
        minHeight: 0,
        width: "100%",
        padding: "12px",
        gap: "16px",
        backgroundColor: "#0A0A0A",
        color: "#F5F5F5",
        fontFamily:
          'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      <div
        className="hide-scrollbar"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "14px",
          minWidth: 0,
          minHeight: 0,
          height: "100%",
          overflowY: "auto",
          overflowX: "hidden",
          paddingRight: "6px",
          boxSizing: "border-box",
        }}
      >
        {homePagePosts.length === 0 ? (
          <>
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
                No Posts For You Yet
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
                There's nothing here just yet. Be the one to make the first move
                — share a post and get the conversation started.
              </p>
            </div>
          </>
        ) : (
          homePagePosts.map((post) => (
            <div
              key={post.data._id}
              style={{
                height: "380px",
                minHeight: "380px",
                flexShrink: 0,
                minWidth: 0,
              }}
            >
              <HomePagecards post={post} />
            </div>
          ))
        )}
      </div>
      <div
        style={{
          backgroundColor: "#111111",
          border: "1px solid #303030",
          borderRadius: "12px",
          padding: "16px",
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
          minHeight: 0,
          height: "100%",
          overflow: "hidden",
          boxSizing: "border-box",
        }}
      >
        <h1
          style={{
            fontSize: "22px",
            fontWeight: 650,
            letterSpacing: "-0.5px",
            margin: "0 0 16px",
            paddingBottom: "14px",
            borderBottom: "1px solid #303030",
            color: "#F5F5F5",
            flexShrink: 0,
          }}
        >
          Notifications
        </h1>

        <div
          className="hide-scrollbar"
          style={{
            flex: 1,
            minHeight: 0,
            overflowY: "auto",
            overflowX: "hidden",
            paddingRight: "3px",
          }}
        >
          <Notifications />
        </div>
      </div>
    </div>
  );
}
