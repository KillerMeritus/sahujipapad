import authMiddleware from "./auth.middleware.js";

const adminMiddleware = async (req, res, next) => {
  await authMiddleware(req, res, () => {
    if (req.customer?.role !== "admin") {
      return res.status(403).json({ success: false, message: "Administrator access required" });
    }
    next();
  });
};

export default adminMiddleware;
