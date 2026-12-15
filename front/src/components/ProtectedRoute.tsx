import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";

interface ProtectedRouteProps {
  children: ReactNode;
  redirectTo?: string;
}

function hasValidSession(): boolean {
  try {
    const isLogged = window.localStorage.getItem("isLogged");
    return isLogged === "true";
  } catch {
    return false;
  }
}

export function ProtectedRoute({
  children,
  redirectTo = "/login",
}: ProtectedRouteProps) {
  const location = useLocation();

  if (!hasValidSession()) {
    return <Navigate to={redirectTo} replace state={{ from: location }} />;
  }

  return <>{children}</>;
}
