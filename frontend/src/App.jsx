import { Route, Routes } from "react-router";
import { LoginPage } from "./loginpage";
import { Homepage } from "./homepage";
import { Navigation } from "./router";
import { ProtectedRoute } from "./auth";
import { CreateTask } from "./profile/taskCreation";
import { ProfileNavigator } from "./profile/profilenavigator";
import { ProfilePage } from "./profile/profile";
import { SocketHandler } from "./sockets/socketHandler";
import { ActivityLog } from "./profile/activityLog";
import { Notifications } from "./profile/notifications";
function App() {
  return (
    <>
      <SocketHandler />
      <Routes>
        <Route path="/login" element={<LoginPage />}></Route>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Navigation />
            </ProtectedRoute>
          }
        >
          <Route
            path="home"
            element={
              <ProtectedRoute>
                <Homepage />
              </ProtectedRoute>
            }
          ></Route>
          <Route
            element={
              <ProtectedRoute>
                <ProfileNavigator />
              </ProtectedRoute>
            }
          >
            <Route path="profile" element={<ProfilePage />}></Route>
            <Route path="creation" element={<CreateTask />}></Route>
            <Route path="activitylog" element={<ActivityLog />}></Route>
            <Route path="notifications" element={<Notifications />}></Route>
          </Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
