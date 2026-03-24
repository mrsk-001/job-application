import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const { user } = useSelector((store) => store.auth);

  // If user is missing, send them to login
  if (!user) return <Navigate to="/login" replace />;

  // Only recruiters can access admin routes
  if (user.role !== "recruiter") return <Navigate to="/" replace />;

  return <>{children}</>;
};

export default ProtectedRoute;