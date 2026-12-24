import { createContext } from "react";
import type { IUser } from "../interfaces/auth";

export interface IAuthContext {
  user: IUser | null;
  isAuthenticated: boolean;
  authLoading: boolean;
  authError: string | null;
  setUser: (user: IUser | null) => void;
  refreshUser: () => Promise<void>;
  retryAuthentication: () => Promise<void>;
  logoutUser: () => Promise<void>;
}

export const AuthContext = createContext<IAuthContext | undefined>(undefined);
