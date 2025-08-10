import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import api from "../api/axiosClient";

const PrivateRoute = () => {
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUserRole = async () => {
      try {
        const res = await api.get("/role");
        setRole(res.data.role);
        console.log(res);
      } catch {
        setRole(null);
      } finally {
        setLoading(false);
      }
    };
    getUserRole();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }
  if (role === "admin") return <Outlet />;
  return <Navigate to={"/login"} replace />;
};

export default PrivateRoute;
