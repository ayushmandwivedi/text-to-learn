import { useAuth0 } from "@auth0/auth0-react";

import { API_BASE_URL } from "../utils/api";

export function useAuthenticatedApi() {
  const { getAccessTokenSilently } = useAuth0();

  return async function authenticatedRequest(path, options = {}) {
    const token = await getAccessTokenSilently();
    return apiRequest(path, {
      ...options,
      headers: {
        Authorization: `Bearer ${token}`,
        ...options.headers
      }
    });
  };
}

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers
    },
    ...options
  });

  const body = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(body?.error?.message || "The API request failed");
  }
  return body;
}
