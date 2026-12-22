import { useAuth0 } from "@auth0/auth0-react";

export default function Topbar() {
  const { isAuthenticated, loginWithRedirect, logout, user } = useAuth0();

  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Learning workspace</p>
        <strong>Text to Learn</strong>
      </div>
      {isAuthenticated ? (
        <button
          className="login-link"
          type="button"
          onClick={() =>
            logout({ logoutParams: { returnTo: window.location.origin } })
          }
        >
          Sign out{user?.name ? ` · ${user.name}` : ""}
        </button>
      ) : (
        <button
          className="login-link"
          type="button"
          onClick={() => loginWithRedirect()}
        >
          Sign in
        </button>
      )}
    </header>
  );
}
