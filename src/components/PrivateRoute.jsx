import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children, allowedRoles }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // não logado
  if (!token) {
    return <Navigate to="/" />;
  }

  // sem permissão
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/reception" />;
  }

  return children;
}