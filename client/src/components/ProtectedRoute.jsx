import { useAuth0 } from "@auth0/auth0-react";

import LoadingSpinner from "./LoadingSpinner";

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0();

  if (isLoading) {
    return <LoadingSpinner label="Checking your session..." />;
  }

  if (!isAuthenticated) {
    loginWithRedirect();
    return <LoadingSpinner label="Redirecting to login..." />;
  }

  return children;
}
