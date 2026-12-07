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
    <>
      <h2>My Activity</h2>
      {activityData?.map((item) => {
        return (
          <div
            style={{ outline: "3px solid orange", padding: "4px" }}
            key={item._id}
          >
            <h3 style={{ outline: "3px solid blue" }}>{item.logData}</h3>
            <h4 style={{ outline: "3px solid green" }}>
              {item.time.toString()}
            </h4>
          </div>
        );
      })}
    </>
  );
}
