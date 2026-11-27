"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  X,
  Mail,
  Lock,
  User,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  HelpCircle,
} from "lucide-react";
import { useAuth, decodeGoogleJwt } from "@/context/AuthContext";

// Extend window object for Google Identity Services SDK
declare global {
  interface Window {
    google?: any;
  }
}

export default function AuthModal() {
  const {
    isAuthModalOpen,
    authModalMode,
    selectedTier,
    closeAuthModal,
    openLoginModal,
    openRegisterModal,
    loginWithGoogleProfile,
    loginWithEmail,
    registerWithEmail,
  } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  // Direct Gmail inputs
  const [googleEmailInput, setGoogleEmailInput] = useState("");
  const [googleNameInput, setGoogleNameInput] = useState("");
  const [showDirectGmailInput, setShowDirectGmailInput] = useState(false);
  const [showAdminGuide, setShowAdminGuide] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [googleSdkReady, setGoogleSdkReady] = useState(false);

  const googleBtnContainerRef = useRef<HTMLDivElement>(null);

  const GOOGLE_CLIENT_ID =
    process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ||
    "248269170010-97ub8967kpuqkee7beo6jtbfrmku9cci.apps.googleusercontent.com";

  // Initialize Google Identity Services (GIS) when modal opens
  useEffect(() => {
    if (!isAuthModalOpen) return;

    let timer: NodeJS.Timeout | null = null;
    let attempts = 0;

    const tryInitGoogle = () => {
      attempts++;
      if (typeof window === "undefined" || !window.google?.accounts?.id) {
        if (attempts > 30 && timer) clearInterval(timer);
        return false;
      }

      try {
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: async (response: any) => {
            if (response?.credential) {
              setLoading(true);
              setError(null);
              try {
                const decoded = decodeGoogleJwt(response.credential);
                if (decoded && decoded.email) {
                  await loginWithGoogleProfile({
                    email: decoded.email,
                    name: decoded.name || decoded.given_name || decoded.email.split("@")[0],
                    avatar: decoded.picture,
                    sub: decoded.sub,
                  });
                } else {
                  setError("Không thể giải mã chứng chỉ tài khoản Google");
                }
              } catch (err: any) {
                setError(err?.message || "Đăng nhập Google thất bại");
              } finally {
                setLoading(false);
              }
            }
          },
          auto_select: false,
          cancel_on_tap_outside: true,
        });

        if (googleBtnContainerRef.current) {
          googleBtnContainerRef.current.innerHTML = "";
          window.google.accounts.id.renderButton(googleBtnContainerRef.current, {
            type: "standard",
            theme: "outline",
            size: "large",
            text: authModalMode === "register" ? "signup_with" : "continue_with",
            shape: "rectangular",
            logo_alignment: "left",
            width: 360,
            locale: "vi",
          });
          setGoogleSdkReady(true);
        }

        return true;
      } catch (err) {
        console.error("Lỗi khởi tạo Google Identity Services:", err);
        return false;
      }
    };

    if (!tryInitGoogle()) {
      timer = setInterval(() => {
        if (tryInitGoogle()) {
          if (timer) clearInterval(timer);
        }
      }, 300);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isAuthModalOpen, authModalMode, GOOGLE_CLIENT_ID, loginWithGoogleProfile]);

  if (!isAuthModalOpen) return null;

  // Launch Google OAuth 2.0 Account Picker Popup
  const handleLaunchGooglePopup = () => {
    setError(null);
    if (typeof window !== "undefined" && window.google?.accounts?.oauth2) {
      try {
        const tokenClient = window.google.accounts.oauth2.initTokenClient({
          client_id: GOOGLE_CLIENT_ID,
          scope: "https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email",
          callback: async (tokenResponse: any) => {
            if (tokenResponse?.error) {
              console.error("Google OAuth token error:", tokenResponse);
              setShowDirectGmailInput(true);
              setError(
                "Tên miền hiện tại chưa được cấp quyền (origin) trong Google Cloud Console của Client ID này. Vui lòng nhập trực tiếp Gmail bên dưới."
              );
              return;
            }
            if (tokenResponse?.access_token) {
              setLoading(true);
              try {
                const res = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
                  headers: {
                    Authorization: `Bearer ${tokenResponse.access_token}`,
                  },
                });
                const userInfo = await res.json();
                if (userInfo?.email) {
                  await loginWithGoogleProfile({
                    email: userInfo.email,
                    name: userInfo.name,
                    avatar: userInfo.picture,
                    sub: userInfo.sub,
                  });
                } else {
                  setError("Không tìm thấy thông tin email từ Google");
                }
              } catch (e: any) {
                setError("Lỗi kết nối máy chủ Google: " + e.message);
              } finally {
                setLoading(false);
              }
            }
          },
          error_callback: (err: any) => {
            console.error("Google OAuth token error callback:", err);
            setShowDirectGmailInput(true);
            setError(
              "Cửa sổ Google bị chặn hoặc tên miền chưa được cấp phép trong Google Cloud Console. Bạn có thể nhập trực tiếp Gmail bên dưới để đăng nhập."
            );
          },
        });

        tokenClient.requestAccessToken({ prompt: "select_account" });
      } catch (err: any) {
        console.error("Lỗi khi mở tokenClient:", err);
        setShowDirectGmailInput(true);
        setError("Chưa thể mở cửa sổ Google. Bạn có thể nhập địa chỉ Gmail bên dưới.");
      }
    } else {
      // If Google SDK is not ready or blocked, prompt direct email input
      setShowDirectGmailInput(true);
      setError("Đang tải kết nối Google. Quý bác sĩ có thể nhập trực tiếp địa chỉ Gmail bên dưới để tiếp tục.");
    }
  };

  // Direct Gmail submission
  const handleDirectGmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = googleEmailInput.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes("@")) {
      setError("Vui lòng nhập địa chỉ Gmail hợp lệ của bạn (ví dụ: bskhanh@gmail.com)");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await loginWithGoogleProfile({
        email: cleanEmail,
        name: googleNameInput.trim() || undefined,
      });
    } catch (err: any) {
      setError(err?.message || "Đăng nhập thất bại");
    } finally {
      setLoading(false);
    }
  };

  // Standard Email/Password submission
  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (authModalMode === "login") {
        const res = await loginWithEmail(email, password);
        if (!res.success) setError(res.error || "Đăng nhập thất bại");
      } else {
        const res = await registerWithEmail(name, email, password, selectedTier);
        if (!res.success) setError(res.error || "Đăng ký thất bại");
      }
    } catch (err: any) {
      setError(err?.message || "Có lỗi xảy ra, vui lòng thử lại");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden transform transition-all animate-in zoom-in-95 duration-200 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Gradient Accent Bar */}
        <div className="h-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-500" />

        {/* Close Button */}
        <button
          onClick={closeAuthModal}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          aria-label="Đóng"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 mb-3">
              <img
                src="/logo.jpg"
                alt="Logo"
                className="w-10 h-10 rounded-full border border-slate-200 object-cover shadow-xs"
              />
              <span className="text-sm font-extrabold text-slate-900 tracking-tight uppercase">
                CĐHA | CẬP NHẬT
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              {authModalMode === "login" ? "Đăng Nhập Thành Viên" : "Đăng Ký Tài Khoản Mới"}
            </h3>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Mở khóa toàn bộ bài giảng video CĐHA, tải PDF không giới hạn &amp; nhận 7 ngày VIP miễn phí.
            </p>

            {selectedTier && (
              <div className="mt-2.5 inline-block px-3 py-1 bg-amber-50 border border-amber-200 text-amber-700 rounded-full text-[11px] font-bold">
                🎯 Gói đăng ký: {selectedTier}
              </div>
            )}
          </div>

          {/* Mode Switcher Tabs */}
          <div className="flex rounded-xl bg-slate-100 p-1 mb-5 text-xs font-bold">
            <button
              type="button"
              onClick={() => {
                setError(null);
                openLoginModal(selectedTier);
              }}
              className={`flex-1 py-2 rounded-lg transition-all ${
                authModalMode === "login"
                  ? "bg-white text-blue-600 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Đăng nhập
            </button>
            <button
              type="button"
              onClick={() => {
                setError(null);
                openRegisterModal(selectedTier);
              }}
              className={`flex-1 py-2 rounded-lg transition-all ${
                authModalMode === "register"
                  ? "bg-white text-blue-600 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Đăng ký thành viên
            </button>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <div className="flex-1 leading-relaxed">{error}</div>
            </div>
          )}

          {/* Section 1: Official Google Account Sign-In */}
          <div className="space-y-3">
            {/* Google Identity Services official iframe button */}
            <div
              ref={googleBtnContainerRef}
              className="flex justify-center w-full min-h-[44px]"
            />

            {/* Custom Google OAuth Popup Trigger Button */}
            <button
              type="button"
              onClick={handleLaunchGooglePopup}
              disabled={loading}
              className="w-full py-3 px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-700 font-bold text-xs sm:text-sm shadow-xs transition-all flex items-center justify-center gap-3 group relative overflow-hidden"
            >
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                />
              </svg>
              <span>
                {authModalMode === "login"
                  ? "Mở cửa sổ chọn tài khoản Google (Gmail)"
                  : "Đăng ký nhanh bằng Google (Khuyên dùng)"}
              </span>
            </button>

            {/* Direct Gmail Input Option */}
            <div className="pt-1">
              {!showDirectGmailInput ? (
                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => setShowDirectGmailInput(true)}
                    className="text-[11px] text-blue-600 hover:text-blue-800 hover:underline font-semibold"
                  >
                    Hoặc nhập trực tiếp địa chỉ Gmail của bạn &rarr;
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleDirectGmailSubmit}
                  className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 animate-in fade-in duration-150"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-700">
                      Đăng nhập bằng Gmail của bạn:
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowDirectGmailInput(false)}
                      className="text-[10px] text-slate-400 hover:text-slate-600"
                    >
                      Thu gọn
                    </button>
                  </div>

                  <div className="relative">
                    <input
                      type="email"
                      required
                      placeholder="Nhập địa chỉ Gmail (ví dụ: bskhanh@gmail.com)"
                      value={googleEmailInput}
                      onChange={(e) => setGoogleEmailInput(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-xl text-xs bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                    <Mail className="w-3.5 h-3.5 text-blue-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Họ và tên Bác sĩ / Học viên (tuỳ chọn)"
                      value={googleNameInput}
                      onChange={(e) => setGoogleNameInput(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-xl text-xs bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                    <User className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors shadow-xs"
                  >
                    {loading ? "Đang xử lý..." : "Xác nhận & Đăng nhập Gmail này"}
                  </button>
                </form>
              )}
            </div>

            {/* VIP Gift Banner */}
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/80 text-[11px] text-amber-900 font-medium">
              <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
              <span>
                <strong>Quà tặng thành viên:</strong> Tự động kích hoạt <strong>7 ngày dùng thử Gói VIP</strong> khi đăng nhập Gmail!
              </span>
            </div>
          </div>

          {/* Divider */}
          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-3 text-slate-400 font-medium">
                hoặc đăng ký bằng Email &amp; Mật khẩu
              </span>
            </div>
          </div>

          {/* Email / Password Form */}
          <form onSubmit={handleEmailSubmit} className="space-y-3">
            {authModalMode === "register" && (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Họ và tên Bác sĩ / Học viên:
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="BS. Nguyễn Văn A"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Địa chỉ Email:
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-slate-700">
                  Mật khẩu:
                </label>
                {authModalMode === "login" && (
                  <button
                    type="button"
                    onClick={() => alert("Quý bác sĩ có thể đăng nhập nhanh bằng Gmail hoặc liên hệ ban quản trị để được hỗ trợ mật khẩu.")}
                    className="text-[11px] text-blue-600 hover:underline"
                  >
                    Quên mật khẩu?
                  </button>
                )}
              </div>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
            >
              <span>{authModalMode === "login" ? "Đăng Nhập" : "Hoàn Tất Đăng Ký"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Member Privileges Footer */}
          <div className="mt-5 pt-3.5 border-t border-slate-100 space-y-1.5 text-[11px] text-slate-500">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span>Đọc toàn bộ bài giảng &amp; bản dịch chuyên đề RadioGraphics</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span>Tải file PDF gốc chất lượng cao không giới hạn</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span>Lưu bài học yêu thích, xem video bài giảng mọi lúc trên PC &amp; Mobile</span>
            </div>
          </div>

          {/* Developer / Admin Notice on Google OAuth Configuration */}
          <div className="mt-4 pt-3 border-t border-dashed border-slate-200">
            <button
              type="button"
              onClick={() => setShowAdminGuide(!showAdminGuide)}
              className="w-full flex items-center justify-between text-[10px] text-slate-400 hover:text-slate-600 py-1"
            >
              <span className="flex items-center gap-1">
                <HelpCircle className="w-3 h-3 text-slate-400" />
                Hướng dẫn cấu hình Google Cloud OAuth (dành cho Admin)
              </span>
              {showAdminGuide ? (
                <ChevronUp className="w-3 h-3" />
              ) : (
                <ChevronDown className="w-3 h-3" />
              )}
            </button>

            {showAdminGuide && (
              <div className="mt-2 p-3 rounded-xl bg-slate-50 text-[11px] text-slate-600 space-y-1.5 leading-relaxed animate-in fade-in duration-150">
                <div className="font-bold text-slate-800">
                  Để cửa sổ Google Popup mở mượt mà trên domain chính thức:
                </div>
                <ol className="list-decimal pl-4 space-y-1 text-slate-600">
                  <li>
                    Truy cập{" "}
                    <a
                      href="https://console.cloud.google.com/apis/credentials"
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 underline font-semibold inline-flex items-center gap-0.5"
                    >
                      Google Cloud Console Credentials <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </li>
                  <li>
                    Tạo <strong>OAuth Client ID (Web application)</strong>.
                  </li>
                  <li>
                    Tại mục <strong>Authorized JavaScript origins</strong>, thêm domain của web:
                    <div className="font-mono bg-white p-1 rounded border border-slate-200 text-[10px] mt-0.5">
                      https://cdha-cap-nhat.vercel.app
                    </div>
                  </li>
                  <li>
                    Dán Client ID vào biến môi trường Vercel hoặc file <code className="font-mono bg-white px-1">.env.local</code>:
                    <div className="font-mono bg-white p-1 rounded border border-slate-200 text-[10px] mt-0.5">
                      NEXT_PUBLIC_GOOGLE_CLIENT_ID=...
                    </div>
                  </li>
                </ol>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
