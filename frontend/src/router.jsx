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
    <>
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "16px 32px",
          backgroundColor: "#0f172a",
          color: "#ffffff",
        }}
      >
        <h2 style={{ margin: 0 }}>FullStack</h2>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <NavLink to="/home" style={navStyle}>
            Home
          </NavLink>
          <NavLink to="/profile" style={navStyle}>
            Profile
          </NavLink>
          <NavLink style={navStyle} onClick={handleClick}>
            Logout
          </NavLink>
        </div>
      </nav>

      <main style={{ padding: "24px" }}>
        <Outlet />
      </main>
    </>
  );
}
