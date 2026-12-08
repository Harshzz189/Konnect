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
        gap: "12px",
        padding: "12px",
        background: "#171717",
        color: "#ECECEC",
        fontFamily:
          'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        fontSize: "15px",
        lineHeight: 1.6,
      }}
    >
      {notificationData.map((item) => {
        return (
          <div
            key={item._id}
            style={{
              border: "1px solid #424242",
              borderRadius: "8px",
              padding: "14px",
              background: "#212121",
              boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
              overflowWrap: "anywhere",
            }}
          >
            <p
              style={{
                margin: "0 0 10px",
                lineHeight: 1.5,
                fontSize: "14px",
                color: "#ECECEC",
              }}
            >
              {item.data}
            </p>

            <p
              style={{
                margin: 0,
                fontSize: "12px",
                color: "#8E8E8E",
                borderTop: "1px solid #424242",
                paddingTop: "8px",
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
      })}
    </div>
  );
}
