import React from "react";
import { Navigate } from "react-router-dom";

const RootRoute = () => {
  return <Navigate to="/home" replace />;
};

export default RootRoute;