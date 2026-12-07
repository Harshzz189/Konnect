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
    <div>
      {notificationData.map((item) => {
        return (
          <div id={item._id}>
            <p>{item.data}</p>
            <p>{item.time}</p>
          </div>
        );
      })}
    </div>
  );
}
