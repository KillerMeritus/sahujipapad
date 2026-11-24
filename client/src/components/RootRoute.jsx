import { Navigate, useLocation } from "react-router-dom";

export default function RootRoute() {
  const { state } = useLocation();
  return <Navigate to="/home" replace state={state} />;
}
