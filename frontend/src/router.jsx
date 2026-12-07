import { NavLink, Outlet, useNavigate } from "react-router";
import axiosInstance from "./Thunk/axios";
export function Navigation() {
  const navigate = useNavigate();
  function navStyle({ isActive }) {
    return {
      fontSize: "16px",
      textDecoration: "none",
      padding: "10px 16px",
      borderRadius: "6px",
      color: isActive ? "#ffffff" : "#cbd5e1",
      backgroundColor: isActive ? "#334155" : "transparent",
      fontWeight: isActive ? "600" : "400",
      transition: "0.2s ease",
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
        gridTemplateRows: "80px 1fr",
      }}
    >
      <div
        style={{
          display: "flex",
          alignContent: "center",
          justifyContent: "center",
        }}
      >
        <h1> KONNECT</h1>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "100px 1fr",
          height: "70px",
        }}
      >
        <nav
          style={{
            display: "flex",
            flexDirection: "column",
            height: "370px",
            backgroundColor: "#0f172a",
            color: "#ffffff",
          }}
        >
          <h3>MENU</h3>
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
          <NavLink style={navStyle} onClick={handleClick}>
            Logout
          </NavLink>
        </nav>

        <main style={{ padding: "10px" }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
