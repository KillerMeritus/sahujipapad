import authMiddleware from "./auth.middleware.js";

const adminMiddleware = (req, res, next) => {
  return authMiddleware(req, res, () => {
    if (req.customer?.role !== "admin") {
      return res.status(403).json({ success: false, message: "Administrator access required" });
    }
    // The dashboard sends a bearer token for writes to protect cookie sessions from CSRF.
    const bearer = req.get("Authorization")?.match(/^Bearer (\S+)$/)?.[1];
    if (req.method !== "GET" && req.method !== "HEAD" &&
        (!bearer || (req.cookies?.token && req.cookies.token !== bearer))) {
      return res.status(403).json({ message: "Administrator bearer token required" });
    }
    next();
  });
};

export default adminMiddleware;
