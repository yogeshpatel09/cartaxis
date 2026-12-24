import { Navigate, Outlet, useLocation } from "react-router-dom";
import LoadingState from "../components/common/LoadingState";
import ErrorState from "../components/common/ErrorState";
import { useAuth } from "../context/useAuth";

interface ProtectedRouteProps {
  allowedRoles?: string[];
}

const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
  const {
    user,
    isAuthenticated,
    authLoading,
    authError,
    retryAuthentication,
  } = useAuth();
  const location = useLocation();

  // Wait until authentication check completes
  if (authLoading) {
    return <LoadingState message="Checking authentication..." />;
  }

  if (authError) {
    return (
      <ErrorState
        title="Unable to Verify Session"
        message={authError}
        onRetry={() => void retryAuthentication()}
      />
    );
  }

  // Redirect unauthenticated users to login
  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    );
  }

  // Check user role
  if (allowedRoles && !allowedRoles.includes(user?.role || "")) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;