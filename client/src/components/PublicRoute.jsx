import React, { useEffect, useState } from "react";
import { Navigate, useSearchParams } from "react-router-dom";
import { axiosInstance } from "../axiosCalls/axios";

const PublicRoute = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setAuthenticated(false);
        setLoading(false);
        return;
      }
      try {
        await axiosInstance.get("/customers/me");
        setAuthenticated(true);
      } catch (err) {
        localStorage.removeItem("token");
        setAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F1E2]">
        <div className="w-10 h-10 border-4 border-[#173B24] border-t-[#F3C43D] rounded-full animate-spin"></div>
      </div>
    );
  }

  const redirectTarget = searchParams.get("redirect") || "/home";

  return authenticated ? (
    <Navigate to={redirectTarget} replace />
  ) : (
    children
  );
};

export default PublicRoute;