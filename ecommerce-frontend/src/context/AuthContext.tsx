import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { IUser } from "../interfaces/auth";
import { getMe, logout as logoutApi } from "../services/api/auth";

const AUTH_STORAGE_KEY = import.meta.env.VITE_AUTH_STORAGE_KEY;

interface IAuthContext {
  user: IUser | null;
  isAuthenticated: boolean;
  authLoading: boolean;
  setUser: (user: IUser | null) => void;
  refreshUser: () => Promise<void>;
  logoutUser: () => Promise<void>;
}

const AuthContext = createContext<IAuthContext | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUserState] = useState<IUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Update state and localStorage together
  const setUser = (user: IUser | null) => {
    setUserState(user);

    if (user) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  };

  // Verify session with backend
  const refreshUser = useCallback(async () => {
    try {
      const response = await getMe();

      if (response.data.success) {
        setUser(response.data.data);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        // Restore cached user immediately
        const storedUser = localStorage.getItem(AUTH_STORAGE_KEY);

        if (storedUser) {
          setUserState(JSON.parse(storedUser));
        }

        // Verify actual authentication with backend
        await refreshUser();
      } catch {
        setUser(null);
      } finally {
        setAuthLoading(false);
      }
    };

    initializeAuth();
  }, [refreshUser]);

  const logoutUser = async () => {
    try {
      await logoutApi();
    } finally {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        authLoading,
        setUser,
        refreshUser,
        logoutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
};