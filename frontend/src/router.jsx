import { NavLink, Outlet, useNavigate } from "react-router";
import axiosInstance from "./Thunk/axios";
import { useState } from "react";
export function Navigation() {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  function navStyle({ isActive }) {
    return {
      display: "flex",
      alignItems: "center",
      width: "100%",
      boxSizing: "border-box",
      padding: "12px 14px",
      borderRadius: "7px",
      textDecoration: "none",
      fontFamily:
        'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      fontSize: "14px",
      fontWeight: isActive ? 600 : 500,
      color: isActive ? "#FFFFFF" : "#A3A3A3",
      background: isActive ? "#292929" : "transparent",
      border: "1px solid transparent",
      transition: "background 0.15s ease",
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
      <div
        style={{
          display: "grid",
          gridTemplateRows: "70px minmax(0, 1fr)",
          width: "100vw",
          height: "100vh",
          boxSizing: "border-box",
          background: "#111111",
          color: "#ECECEC",
          fontFamily:
            'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "#111111",
            borderBottom: "1px solid #292929",
            padding: "18px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "14px",
                background: "#F5F5F5",
                color: "#0A0A0A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: "bold",
              }}
            >
              K
            </div>

            <h1
              style={{
                fontFamily: "Georgia, serif",
                fontStyle: "italic",
                fontWeight: 600,
                fontSize: "34px",
                letterSpacing: "-1.5px",
                margin: 0,
                color: "#FFFFFF",
              }}
            >
              Konnect
            </h1>
          </div>

          <p
            style={{
              margin: "8px 0 0",
              color: "#777777",
              fontSize: "10px",
              letterSpacing: "2px",
            }}
          >
            V1.0 · Konnect · CREATE · REACT · COMMENT
          </p>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: showMenu
              ? "220px minmax(0, 1fr)"
              : "48px minmax(0, 1fr)",
            minHeight: 0,
            minWidth: 0,
            overflow: "hidden",
          }}
        >
          {!showMenu ? (
            <div
              style={{
                width: "48px",
                display: "flex",
                justifyContent: "center",
                padding: "10px 0",
                boxSizing: "border-box",
              }}
            >
              <button
                onClick={() => {
                  setShowMenu((prev) => !prev);
                }}
                style={{
                  width: "36px",
                  height: "36px",
                  background: "transparent",
                  color: "#F5F5F5",
                  border: "none",
                  borderRadius: "7px",
                  fontSize: "20px",
                  cursor: "pointer",
                }}
              >
                ☰
              </button>
            </div>
          ) : (
            <nav
              style={{
                display: "flex",
                flexDirection: "column",
                minHeight: 0,
                minWidth: 0,
                background: "#111111",
                borderRight: "1px solid #303030",
                padding: "18px 12px",
                gap: "8px",
                boxSizing: "border-box",
                fontFamily:
                  'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "4px 8px 18px",
                  borderBottom: "1px solid #303030",
                  marginBottom: "10px",
                }}
              >
                <h3
                  style={{
                    fontSize: "11px",
                    fontWeight: 600,
                    letterSpacing: "1.4px",
                    margin: 0,
                    color: "#777777",
                  }}
                >
                  MENU
                </h3>

                <button
                  onClick={() => {
                    setShowMenu((prev) => !prev);
                  }}
                  style={{
                    background: "transparent",
                    color: "#F5F5F5",
                    border: "none",
                    fontSize: "22px",
                    cursor: "pointer",
                    padding: "4px 8px",
                  }}
                >
                  ×
                </button>
              </div>

              <NavLink to="/home" style={navStyle}>
                Home
              </NavLink>

              <NavLink to="/profile" style={navStyle}>
                Profile
              </NavLink>

              <NavLink to="/activityLog" style={navStyle}>
                Logs
              </NavLink>

              <NavLink
                to="/createPost"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "11px 12px",
                  marginTop: "10px",
                  borderRadius: "7px",
                  background: "#F5F5F5",
                  color: "#111111",
                  border: "1px solid #F5F5F5",
                  fontSize: "13px",
                  fontWeight: 650,
                  textDecoration: "none",
                  textAlign: "center",
                }}
              >
                Create Post
              </NavLink>

              <div style={{ flex: 1 }} />

              <NavLink
                to="/"
                onClick={handleClick}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "11px 12px",
                  borderRadius: "7px",
                  background: "#181818",
                  color: "#D4D4D4",
                  border: "1px solid #303030",
                  fontSize: "13px",
                  fontWeight: 600,
                  textDecoration: "none",
                  textAlign: "center",
                  cursor: "pointer",
                }}
              >
                Logout
              </NavLink>
            </nav>
          )}

          <main
            style={{
              minWidth: 0,
              minHeight: 0,
              width: "100%",
              overflowY: "auto",
              overflowX: "hidden",
              background: "#111111",
              color: "#ECECEC",
            }}
          >
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
}
