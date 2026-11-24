import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate, useOutletContext } from "react-router-dom";
import { useDispatch } from "react-redux";
import { axiosInstance } from "../../axiosCalls/axios";
import { resetCart } from "../../redux/cartSlice";
import { errorMessage } from "./shared";

export default function AdminLayout() {
  const customer = useOutletContext();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function logout() {
    setBusy(true);
    setError("");
    try {
      await axiosInstance.post("/customers/logout");
      localStorage.removeItem("token");
      dispatch(resetCart());
      navigate("/login", { replace: true });
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#f8f6f0] lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="bg-[#173b24] p-5 text-white lg:p-7">
        <Link className="text-xl font-semibold" to="/admin">Sahu Ji Papad</Link>
        <nav aria-label="Admin navigation" className="mt-5 flex flex-wrap gap-2 lg:flex-col">
          {[["Dashboard", "/admin"], ["Products", "/admin/products"], ["Orders", "/admin/orders"]].map(([label, to]) => (
            <NavLink key={to} end={to === "/admin"} to={to}
              className={({ isActive }) => `rounded-lg px-3 py-2 ${isActive ? "bg-[#f3c43d] font-semibold text-[#173b24]" : "hover:bg-white/10"}`}>
              {label}
            </NavLink>
          ))}
          <Link className="rounded-lg px-3 py-2 hover:bg-white/10" to="/">Storefront ↗</Link>
        </nav>
      </aside>
      <div className="min-w-0">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 bg-white px-5 py-4 lg:px-8">
          <span><strong>{customer.fullName}</strong><span className="ml-2 text-sm text-stone-600">Administrator</span></span>
          <button disabled={busy} className="rounded-lg border border-stone-300 px-3 py-2" onClick={logout}>Log out</button>
        </header>
        <div className="mx-auto max-w-[90rem] p-5 lg:p-8">
          {error && <p role="alert" className="mb-4 text-red-800">{error}</p>}
          <Outlet />
        </div>
      </div>
    </div>
  );
}
