import { Route, Routes } from "react-router";
import { LoginPage } from "./loginpage";
import { Homepage } from "./homepage";
import { Navigation } from "./router";
import { ProtectedRoute } from "./auth";
import { CreateTask } from "./profile/taskCreation";
import { ProfilePage } from "./profile/profile";
import { SocketHandler } from "./sockets/socketHandler";
import { ActivityLog } from "./profile/activityLog";
import { ErrorNotifier } from "./errorNotification";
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
              <ErrorNotifier />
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
                <ProfilePage />
              </ProtectedRoute>
            }
          ></Route>
          <Route path="profile" element={<ProfilePage />}></Route>
          <Route path="createPost" element={<CreateTask />}></Route>
          <Route path="activityLog" element={<ActivityLog />}></Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
