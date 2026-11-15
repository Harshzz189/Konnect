import { NavLink, Outlet } from "react-router";

export function ProfileNavigator() {
  return (
    <>
      <nav>
        <NavLink to="/profile">Profile</NavLink>
        <NavLink to="/creation">Create task</NavLink>
        <NavLink to="/activityLog"> lOGS </NavLink>
        <NavLink to="/notifications"> Notifications </NavLink>
      </nav>
      <Outlet />
    </>
  );
}
