import jwt from "jsonwebtoken";

const isAuthenticated = async (req, res, next) => {
  try {
    // Try to get token from cookies first (for same-origin requests)
    // Then try Authorization header (for cross-origin requests like Vercel → Render)
    let token = req.cookies.token;
    
    if (!token && req.headers.authorization) {
      // Extract token from "Bearer <token>" format
      const authHeader = req.headers.authorization;
      if (authHeader.startsWith("Bearer ")) {
        token = authHeader.slice(7);
      }
    }
    
    if (!token) {
      return res.status(401).json({
        message: "User not authenticated",
        success: false,
      });
    }
    const decode = await jwt.verify(token, "kumar");
    if (!decode) {
      return res.status(401).json({
        message: "Invalid token",
        success: false,
      });
    }
    req.id = decode.userId;
    next();
  } catch (error) {
    console.log(error);
  }
};
export default isAuthenticated;
