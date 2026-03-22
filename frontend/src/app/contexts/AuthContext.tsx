import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import keycloak from "../contexts/keycloak";

type Role = "admin" | "user";

interface AuthContextType {
  isInitialized: boolean;
  isAuthenticated: boolean;
  token: string | null;
  username: string | null;
  roles: string[];
  isAdmin: boolean;
  hasRole: (role: Role) => boolean;
  login: (redirectTo?: string) => void;
  logout: () => void;
  refreshNow: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isInitialized, setIsInitialized] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [username, setUsername] = useState<string | null>(null);
  const [roles, setRoles] = useState<string[]>([]);

  const syncFromKeycloak = () => {
    const auth = !!keycloak.authenticated;
    setIsAuthenticated(auth);
    setToken(keycloak.token ?? null);

    const parsed: any = keycloak.tokenParsed ?? {};
    setUsername(parsed.preferred_username ?? parsed.email ?? null);

    const realmRoles: string[] = parsed?.realm_access?.roles ?? [];
    setRoles(realmRoles);
  };

  const refreshNow = async () => {
    try {
      // Refresh si token expire dans < 30s
      const refreshed = await keycloak.updateToken(30);
      syncFromKeycloak();
      return refreshed;
    } catch {
      // refresh token invalide => logout
      await keycloak.logout({ redirectUri: window.location.origin });
      return false;
    }
  };

  useEffect(() => {
    let interval: number | undefined;

    (async () => {
      await keycloak.init({
        onLoad: "check-sso",      // ✅ pas de login automatique
        pkceMethod: "S256",       // ✅ PKCE
        checkLoginIframe: false,  // ✅ évite problèmes iframe localhost
        silentCheckSsoRedirectUri: window.location.origin + "/silent-check-sso.html",
      });

      syncFromKeycloak();
      setIsInitialized(true);

      // ✅ refresh auto toutes les 20s (tu peux mettre 30s)
      interval = window.setInterval(() => {
        if (keycloak.authenticated) refreshNow();
      }, 20000);

      keycloak.onTokenExpired = () => {
        refreshNow();
      };
    })();

    return () => {
      if (interval) window.clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isAdmin = roles.includes("admin");

  const value = useMemo<AuthContextType>(() => {
    return {
      isInitialized,
      isAuthenticated,
      token,
      username,
      roles,
      isAdmin,
      hasRole: (role: Role) => roles.includes(role),
      login: (redirectTo?: string) =>
        keycloak.login({
          redirectUri: redirectTo ? window.location.origin + redirectTo : window.location.origin,
        }),
      logout: () => keycloak.logout({ redirectUri: window.location.origin }),
      refreshNow,
    };
  }, [isInitialized, isAuthenticated, token, username, roles, isAdmin]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}