import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { axiosInstance } from "../axiosCalls/axios";

export default function AdminRoute() {
  const location = useLocation();
  const [attempt, setAttempt] = useState(0);
  const [session, setSession] = useState({ state: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    const token = localStorage.getItem("token");
    if (!token) {
      setSession({ state: "guest" });
      return;
    }

    axiosInstance.get("/customers/me", { signal: controller.signal })
      .then(({ data }) => setSession({ state: "ready", customer: data.customer }))
      .catch(error => {
        if (controller.signal.aborted) return;
        if (error.response?.status === 401) {
          localStorage.removeItem("token");
          setSession({ state: "guest" });
        } else {
          setSession({ state: "error" });
        }
      });
    return () => controller.abort();
  }, [attempt]);

  if (session.state === "loading") return <p className="p-8" role="status">Checking access…</p>;
  if (session.state === "error") {
    return (
      <div className="p-8" role="alert">
        Could not verify your session.{" "}
        <button className="underline" onClick={() => {
          setSession({ state: "loading" });
          setAttempt(value => value + 1);
        }}>Try again</button>
      </div>
    );
  }
  if (session.state === "guest") {
    const target = location.pathname + location.search;
    const redirect = target === "/admin" ? target : encodeURIComponent(target);
    return <Navigate replace to={`/login?redirect=${redirect}`} />;
  }
  if (session.customer?.role !== "admin") {
    return <Navigate replace to="/" state={{ notice: "Administrator access is required." }} />;
  }
  return <Outlet context={session.customer} />;
}
