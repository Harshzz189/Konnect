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
    <div
      style={{
        overflowY: "auto",
        height: "750px",
        padding: "12px",
        background: "#0A0A0A",
        color: "#F5F5F5",
        fontFamily:
          'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        boxSizing: "border-box",
      }}
    >
      <h2
        style={{
          color: "#F5F5F5",
          fontSize: "22px",
          fontWeight: 650,
          marginBottom: "20px",
          borderBottom: "1px solid #303030",
          paddingBottom: "12px",
        }}
      >
        My Activity
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {activityData?.length === 0 ? (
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
                No Activity Yet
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
                Your activity history is currently empty. As you interact with
                the community, your recent actions will be recorded here.
              </p>
            </div>
          </>
        ) : (
          activityData?.map((item) => {
            return (
              <div
                style={{
                  padding: "16px",
                  border: "1px solid #303030",
                  borderRadius: "10px",
                  background: "#111111",
                  color: "#F5F5F5",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.18)",
                  boxSizing: "border-box",
                }}
                key={item._id}
              >
                <p
                  style={{
                    fontSize: "14px",
                    fontWeight: 500,
                    lineHeight: 1.6,
                    margin: "0 0 12px",
                    overflowWrap: "anywhere",
                    color: "#E5E5E5",
                  }}
                >
                  {item.logData}
                </p>

                <div
                  style={{
                    borderTop: "1px solid #303030",
                    paddingTop: "10px",
                  }}
                >
                  <h4
                    style={{
                      fontSize: "12px",
                      fontWeight: 400,
                      color: "#999999",
                      margin: 0,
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
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
