import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { useContext } from "react";
import PageLoader from "../components/common/PageLoader";

export default function AdminProtectedRoute() {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return <PageLoader text="Checking access..." />;
  }

  if (user && user.role === "admin") {
    return <Outlet />;
  }

  return <Navigate to="/login" />;
}
