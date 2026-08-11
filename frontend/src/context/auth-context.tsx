"use client";
import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";

interface UserType {
  _id?: string;
  name: string;
  email: string;
  phone?: string;
  image?: string;
}

interface AuthContextType {
  user: UserType | null;
  token: string | null;
  isLoading: boolean;
  login: (token: string, user: UserType) => void;
  logout: () => void;
  updateProfile: (updates: Partial<UserType>) => Promise<void>;
  updateProfileImage: (file: File) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserType | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialise auth state from localStorage on mount
  useEffect(() => {
    try {
      const t = localStorage.getItem("token");
      const u = localStorage.getItem("user");

      if (t && u) {
        const userData = JSON.parse(u);
        setToken(t);
        setUser(userData);
      } else {
        // Clear any partial/invalid data
        if (t) localStorage.removeItem("token");
        if (u) localStorage.removeItem("user");
      }
    } catch (error) {
      console.error("Error initialising auth:", error);
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    } finally {
      setIsLoading(false);
    }

    // Sync auth state across tabs
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key !== "token" && e.key !== "user") return;

      const t = localStorage.getItem("token");
      const u = localStorage.getItem("user");

      if (t && u) {
        try {
          setToken(t);
          setUser(JSON.parse(u));
        } catch {
          /* ignore parse errors from other tabs */
        }
      } else {
        setToken(null);
        setUser(null);
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const login = (newToken: string, userData: UserType) => {
    if (!newToken || !userData?.email) {
      throw new Error("Invalid login data");
    }

    const cleanUser: UserType = {
      _id: userData._id,
      name: userData.name,
      email: userData.email,
      phone: userData.phone || "",
      image: userData.image || "",
    };

    try {
      localStorage.setItem("token", newToken);
      localStorage.setItem("user", JSON.stringify(cleanUser));
      setToken(newToken);
      setUser(cleanUser);
    } catch (error) {
      console.error("Error saving login data:", error);
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setToken(null);
      setUser(null);
      throw new Error("Failed to save login data");
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  const updateProfile = async (updates: Partial<UserType>) => {
    if (!user) return;
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
  };

  const updateProfileImage = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setUser((prev) => (prev ? { ...prev, image: reader.result as string } : prev));
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        try {
          const userObj = JSON.parse(storedUser);
          userObj.image = reader.result;
          localStorage.setItem("user", JSON.stringify(userObj));
        } catch {
          /* ignore */
        }
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <AuthContext.Provider
      value={{ user, token, isLoading, login, logout, updateProfile, updateProfileImage }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
