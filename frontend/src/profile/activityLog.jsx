import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchLogs } from "../Thunk/apiThunk";
export function ActivityLog() {
  const activityData = useSelector((state) => state.userData.activityLog);
  console.log(activityData);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchLogs());
  }, []);
  return (
    <div style={{ overflowY: "auto", height: "750px" }}>
      <h2
        style={{
          color: "#111111",
          fontSize: "22px",
          marginBottom: "20px",
          borderBottom: "2px solid #111111",
          paddingBottom: "10px",
        }}
      >
        My Activity
      </h2>

      <div>
        {activityData?.map((item) => {
          return (
            <div
              style={{
                padding: "14px",
                marginBottom: "12px",
                border: "1px solid #222222",
                borderRadius: "8px",
                backgroundColor: "#ffffff",
                color: "#111111",
                boxShadow: "0 2px 5px rgba(0,0,0,0.06)",
              }}
              key={item._id}
            >
              <h3
                style={{
                  fontSize: "15px",
                  fontWeight: "500",
                  lineHeight: "1.5",
                  margin: "0 0 10px",
                  overflowWrap: "anywhere",
                }}
              >
                {item.logData}
              </h3>

              <h4
                style={{
                  fontSize: "12px",
                  fontWeight: "400",
                  color: "#666666",
                  margin: 0,
                  borderTop: "1px solid #dddddd",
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
              </h4>
            </div>
          );
        })}
      </div>
    </div>
  );
}
