import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import axios from "axios";

import type { IUser } from "../interfaces/auth";
import { getMe, logout as logoutApi } from "../services/api/auth";
import { AuthContext } from "./AuthContextInstance";

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUserState] = useState<IUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const authVersion = useRef(0);
  const refreshSequence = useRef(0);

  const setUser = useCallback((nextUser: IUser | null) => {
    authVersion.current += 1;
    setUserState(nextUser);
    if (nextUser) setAuthError(null);
  }, []);

  const refreshUser = useCallback(async () => {
    const requestId = ++refreshSequence.current;
    const versionAtStart = authVersion.current;

    try {
      const response = await getMe();
      if (versionAtStart !== authVersion.current) return;

      if (response.data.success && response.data.data) {
        setUser(response.data.data);
        setAuthError(null);
      } else {
        setUser(null);
        setAuthError(null);
      }
    } catch (error) {
      if (versionAtStart !== authVersion.current) return;

      setUser(null);
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        setAuthError(null);
      } else {
        console.error("Unable to refresh the authenticated user:", error);
        setAuthError(
          axios.isAxiosError<{ message?: string }>(error)
            ? error.response?.data?.message ?? "Unable to verify your session. Check your connection and retry."
            : "Unable to verify your session. Check your connection and retry."
        );
      }
    } finally {
      if (requestId === refreshSequence.current) setAuthLoading(false);
    }
  }, [setUser]);

  useEffect(() => {
    // Session restoration is authoritative on the server; no token or user cache is persisted.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refreshUser();
  }, [refreshUser]);

  const retryAuthentication = useCallback(async () => {
    setAuthLoading(true);
    await refreshUser();
  }, [refreshUser]);

  const logoutUser = async () => {
    try {
      await logoutApi();
    } finally {
      setUser(null);
      setAuthError(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        authLoading,
        authError,
        setUser,
        refreshUser,
        retryAuthentication,
        logoutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};