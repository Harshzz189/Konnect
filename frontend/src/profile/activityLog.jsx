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
          <div key={item._id}>
            <h3>{item.logData}</h3>
            <h4>{item.time.toString()}</h4>
          </div>
        );
      })}
    </>
  );
}
