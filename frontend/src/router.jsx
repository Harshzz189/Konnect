import { NavLink, Outlet, useNavigate } from "react-router";
import axiosInstance from "./Thunk/axios";
export function Navigation() {
  const navigate = useNavigate();
  function navStyle({ isActive }) {
    return {
      display: "flex",
      alignItems: "center",
      padding: "12px 14px",
      borderRadius: "8px",
      textDecoration: "none",
      fontSize: "14px",
      fontWeight: isActive ? 600 : 400,
      color: isActive ? "#FFFFFF" : "#B4B4B4",
      background: isActive ? "#303030" : "transparent",
      transition: "background 0.2s ease",
    };
  }
  async function handleClick() {
    const userLogOut = await axiosInstance.get("/logout", {
      withCredentials: true,
    });
    if (!userLogOut.data.error) {
      navigate("/login");
    } else {
      return;
    }
  }
  return (
    <div
      style={{
        display: "grid",
        gridTemplateRows: "75px 1fr",
        minHeight: "100vh",
        background: "#171717",
        color: "#ECECEC",
        fontFamily:
          'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#171717",
          color: "#ECECEC",
        }}
      >
        <h1 style={{ fontSize: "28px", fontWeight: 600, margin: 0 }}>
          KONNECT
        </h1>
      </div>

      {/* Main Layout */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "220px minmax(0, 1fr)",
          minHeight: 0,
        }}
      >
        {/* Sidebar */}
        <nav
          style={{
            display: "flex",
            flexDirection: "column",
            minHeight: "calc(100vh - 75px)",
            backgroundColor: "#212121",
            color: "#ECECEC",
            borderRight: "1px solid #424242",
            padding: "16px 10px",
            gap: "6px",
          }}
        >
          <h3
            style={{
              fontSize: "16px",
              fontWeight: 600,
              padding: "8px 12px",
              margin: "0 0 12px",
              color: "#A1A1A1",
            }}
          >
            MENU
          </h3>

          <NavLink to="/home" style={navStyle}>
            Home
          </NavLink>

          <NavLink to="/profile" style={navStyle}>
            Profile
          </NavLink>

          <NavLink to="/activityLog" style={navStyle}>
            Logs
          </NavLink>

          <NavLink to="/createPost" style={navStyle}>
            CreatePost
          </NavLink>

          <div style={{ flex: 1 }} />

          <NavLink
            style={{
              ...navStyle,
              background: "#7F1D1D",
              color: "#FFFFFF",
              border: "1px solid #991B1B",
              marginTop: "auto",
            }}
            onClick={handleClick}
          >
            Logout
          </NavLink>
        </nav>

        <main
          style={{
            minWidth: 0,
            background: "#171717",
            color: "#ECECEC",
          }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
