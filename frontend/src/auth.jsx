import axiosInstance from "./Thunk/axios";
import { useEffect, useState } from "react";
import { Navigate } from "react-router";
export function ProtectedRoute({ children }) {
  const [authorised, setAuthorised] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await axiosInstance.get("/auth", {
          withCredentials: true,
        });
        //Here Console was ruuning for 4 times  note down this here
        setAuthorised(res.data.data);
      } catch (err) {
        console.log(err.message);
      } finally {
        setLoading(false);
      }
    }
    checkAuth();
  }, []);
  if (loading) return <p>...Loading</p>;
  if (!authorised) return <Navigate to="/login" />;
  if (authorised) return children;
}
