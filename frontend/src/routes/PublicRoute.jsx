import { Navigate, Outlet } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import PageLoader from "../components/common/PageLoader";

export default function PublicRoute() {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return <PageLoader text="Loading..." />;
  }

  // If user is logged in, redirect to homepage or dashboard
  if (user) {
    return <Navigate to="/books" />;
  }

  // Otherwise, render child routes
  return <Outlet />;
}
