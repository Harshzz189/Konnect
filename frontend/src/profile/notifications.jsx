import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchNotifications } from "../Thunk/apiThunk";
export function Notifications() {
  const dispatch = useDispatch();
  const notificationData = useSelector(
    (state) => state.userData.notificationData,
  );
  useEffect(() => {
    dispatch(fetchNotifications());
  }, []);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        padding: "4px 2px",
        background: "#111111",
        color: "#F5F5F5",
        fontFamily:
          'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        fontSize: "14px",
        lineHeight: 1.6,
      }}
    >
      {notificationData.length === 0 ? (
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
            You're All Caught Up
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
            No notifications at the moment. When there's something new to share
            with you, it'll appear here.
          </p>
        </div>
      ) : (
        notificationData.map((item) => {
          return (
            <div
              key={item._id}
              style={{
                border: "1px solid #333333",
                borderRadius: "9px",
                padding: "13px 14px",
                background: "#181818",
                boxShadow: "0 2px 5px rgba(0,0,0,0.15)",
                overflowWrap: "anywhere",
                transition: "background 0.2s ease",
              }}
            >
              <p
                style={{
                  margin: "0 0 12px",
                  lineHeight: 1.6,
                  fontSize: "13px",
                  fontWeight: 450,
                  color: "#E5E5E5",
                  letterSpacing: "0.05px",
                }}
              >
                {item.data}
              </p>

              <p
                style={{
                  margin: 0,
                  fontSize: "11px",
                  fontWeight: 500,
                  color: "#888888",
                  borderTop: "1px solid #303030",
                  paddingTop: "9px",
                  lineHeight: 1.5,
                }}
              >
                {new Date(item.time).toLocaleString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: true,
                })}
              </p>
            </div>
          );
        })
      )}
    </div>
  );
}
