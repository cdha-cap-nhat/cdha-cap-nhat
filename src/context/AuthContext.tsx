"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type MembershipTier =
  | "free"
  | "trial"
  | "regular"
  | "gold"
  | "diamond"
  | "lifetime";

export interface MemberUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  tier: MembershipTier;
  tierName: string;
  joinedDate: string;
  expiresDate?: string;
  provider: "google" | "email";
  bookmarks: string[]; // List of post slugs
}

export function decodeGoogleJwt(token: string): {
  sub: string;
  email: string;
  name?: string;
  picture?: string;
  given_name?: string;
  family_name?: string;
} | null {
  try {
    const base64Url = token.split(".")[1];
    if (!base64Url) return null;
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch (err) {
    console.error("Failed to decode Google JWT:", err);
    return null;
  }
}

interface AuthContextType {
  user: MemberUser | null;
  isLoading: boolean;
  isAuthModalOpen: boolean;
  authModalMode: "login" | "register";
  selectedTier?: string;
  openLoginModal: (tier?: string) => void;
  openRegisterModal: (tier?: string) => void;
  closeAuthModal: () => void;
  loginWithGoogle: (customEmail?: string, customName?: string) => Promise<void>;
  loginWithGoogleProfile: (profile: {
    email: string;
    name?: string;
    avatar?: string;
    sub?: string;
  }) => Promise<MemberUser>;
  loginWithEmail: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  registerWithEmail: (name: string, email: string, pass: string, tier?: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  toggleBookmark: (slug: string) => void;
  isBookmarked: (slug: string) => boolean;
  upgradeTier: (tier: MembershipTier, tierName: string, durationMonths?: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TIER_NAMES: Record<MembershipTier, string> = {
  free: "Thành viên Thường",
  trial: "Trải nghiệm VIP (7 ngày)",
  regular: "Hội viên Thường (3 tháng)",
  gold: "Hội viên Gold (6 tháng)",
  diamond: "Hội viên Kim Cương (12 tháng)",
  lifetime: "Hội viên Vĩnh Viễn",
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<MemberUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<"login" | "register">("login");
  const [selectedTier, setSelectedTier] = useState<string | undefined>(undefined);

  // Load user from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("cdha_member_session");
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Error reading member session:", e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveUserSession = (newUser: MemberUser | null) => {
    setUser(newUser);
    try {
      if (newUser) {
        localStorage.setItem("cdha_member_session", JSON.stringify(newUser));
      } else {
        localStorage.removeItem("cdha_member_session");
      }
    } catch (e) {
      console.error("Error saving member session:", e);
    }
  };

  const openLoginModal = (tier?: string) => {
    setSelectedTier(tier);
    setAuthModalMode("login");
    setIsAuthModalOpen(true);
  };

  const openRegisterModal = (tier?: string) => {
    setSelectedTier(tier);
    setAuthModalMode("register");
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const loginWithGoogleProfile = async (profile: {
    email: string;
    name?: string;
    avatar?: string;
    sub?: string;
  }): Promise<MemberUser> => {
    if (!profile.email || !profile.email.includes("@")) {
      throw new Error("Địa chỉ Gmail không hợp lệ");
    }

    const email = profile.email.trim().toLowerCase();
    const name =
      profile.name?.trim() ||
      email
        .split("@")[0]
        .replace(/[._]/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());

    // Calculate 7-day trial expiry date
    const now = new Date();
    const trialExpiry = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    const expiresDate = `${trialExpiry.getDate()}/${trialExpiry.getMonth() + 1}/${trialExpiry.getFullYear()}`;
    const joinedDate = `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`;

    const avatar =
      profile.avatar ||
      `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0284c7&color=fff&bold=true`;

    const newUser: MemberUser = {
      id: profile.sub ? `g-${profile.sub}` : `usr-${Math.random().toString(36).substr(2, 9)}`,
      name,
      email,
      avatar,
      tier: "trial",
      tierName: TIER_NAMES.trial,
      joinedDate,
      expiresDate,
      provider: "google",
      bookmarks: user?.bookmarks || [],
    };

    saveUserSession(newUser);
    closeAuthModal();
    return newUser;
  };

  const loginWithGoogle = async (customEmail?: string, customName?: string) => {
    if (!customEmail || !customEmail.includes("@")) {
      throw new Error("Vui lòng nhập địa chỉ Gmail chính xác của bạn");
    }
    await loginWithGoogleProfile({
      email: customEmail,
      name: customName,
    });
  };

  const loginWithEmail = async (email: string, _pass: string) => {
    if (!email || !email.includes("@")) {
      return { success: false, error: "Vui lòng nhập địa chỉ email hợp lệ" };
    }

    const name = email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    const now = new Date();
    const joinedDate = `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`;
    const avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=2563eb&color=fff&bold=true`;

    const newUser: MemberUser = {
      id: "usr-" + Math.random().toString(36).substr(2, 9),
      name,
      email,
      avatar,
      tier: "trial",
      tierName: TIER_NAMES.trial,
      joinedDate,
      expiresDate: "7 ngày dùng thử",
      provider: "email",
      bookmarks: user?.bookmarks || [],
    };

    saveUserSession(newUser);
    closeAuthModal();
    return { success: true };
  };

  const registerWithEmail = async (name: string, email: string, _pass: string, _tier?: string) => {
    if (!name.trim()) {
      return { success: false, error: "Vui lòng nhập họ và tên của bạn" };
    }
    if (!email || !email.includes("@")) {
      return { success: false, error: "Vui lòng nhập địa chỉ email hợp lệ" };
    }

    const now = new Date();
    const trialExpiry = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    const expiresDate = `${trialExpiry.getDate()}/${trialExpiry.getMonth() + 1}/${trialExpiry.getFullYear()}`;
    const joinedDate = `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`;
    const avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=10b981&color=fff&bold=true`;

    const newUser: MemberUser = {
      id: "usr-" + Math.random().toString(36).substr(2, 9),
      name,
      email,
      avatar,
      tier: "trial",
      tierName: TIER_NAMES.trial,
      joinedDate,
      expiresDate,
      provider: "email",
      bookmarks: [],
    };

    saveUserSession(newUser);
    closeAuthModal();
    return { success: true };
  };

  const logout = () => {
    saveUserSession(null);
  };

  const toggleBookmark = (slug: string) => {
    if (!user) {
      openLoginModal();
      return;
    }

    const exists = user.bookmarks.includes(slug);
    const updatedBookmarks = exists
      ? user.bookmarks.filter((s) => s !== slug)
      : [...user.bookmarks, slug];

    const updatedUser = { ...user, bookmarks: updatedBookmarks };
    saveUserSession(updatedUser);
  };

  const isBookmarked = (slug: string): boolean => {
    return user ? user.bookmarks.includes(slug) : false;
  };

  const upgradeTier = (tier: MembershipTier, tierName: string, durationMonths?: number) => {
    if (!user) return;

    let expiresDate = "Trọn đời (Vĩnh viễn)";
    if (durationMonths) {
      const d = new Date();
      d.setMonth(d.getMonth() + durationMonths);
      expiresDate = `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
    }

    const updatedUser: MemberUser = {
      ...user,
      tier,
      tierName,
      expiresDate,
    };
    saveUserSession(updatedUser);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthModalOpen,
        authModalMode,
        selectedTier,
        openLoginModal,
        openRegisterModal,
        closeAuthModal,
        loginWithGoogle,
        loginWithGoogleProfile,
        loginWithEmail,
        registerWithEmail,
        logout,
        toggleBookmark,
        isBookmarked,
        upgradeTier,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
