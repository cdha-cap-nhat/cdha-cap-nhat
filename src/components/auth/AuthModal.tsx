"use client";

import React, { useState } from "react";
import { X, Mail, Lock, User, CheckCircle2, ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function AuthModal() {
  const {
    isAuthModalOpen,
    authModalMode,
    selectedTier,
    closeAuthModal,
    openLoginModal,
    openRegisterModal,
    loginWithGoogle,
    loginWithEmail,
    registerWithEmail,
  } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [googleEmailInput, setGoogleEmailInput] = useState("");
  const [showCustomGoogleInput, setShowCustomGoogleInput] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isAuthModalOpen) return null;

  const handleGoogleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await loginWithGoogle(
        googleEmailInput.trim() ? googleEmailInput.trim() : undefined
      );
    } catch (err: any) {
      setError(err?.message || "Đăng nhập Google thất bại, vui lòng thử lại");
    } finally {
      setLoading(false);
    }
  };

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
        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden transform transition-all animate-in zoom-in-95 duration-200"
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

          {/* Primary Action: Google Sign-in */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => handleGoogleSubmit()}
              disabled={loading}
              className="w-full py-3 px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-700 font-bold text-xs sm:text-sm shadow-xs transition-all flex items-center justify-center gap-3 group relative overflow-hidden"
            >
              {/* Google 4-color SVG Logo */}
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
                  ? "Tiếp tục bằng tài khoản Google (Gmail)"
                  : "Đăng ký nhanh bằng Google (Khuyên dùng)"}
              </span>
            </button>

            {/* Quick custom Gmail prompt toggle */}
            {!showCustomGoogleInput ? (
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setShowCustomGoogleInput(true)}
                  className="text-[11px] text-blue-600 hover:text-blue-800 hover:underline"
                >
                  Nhập địa chỉ Gmail cụ thể của bạn &rarr;
                </button>
              </div>
            ) : (
              <form onSubmit={handleGoogleSubmit} className="space-y-2 pt-1 animate-in fade-in duration-150">
                <div className="relative">
                  <input
                    type="email"
                    placeholder="ví dụ: bacsi.nguyen@gmail.com"
                    value={googleEmailInput}
                    onChange={(e) => setGoogleEmailInput(e.target.value)}
                    className="w-full pl-9 pr-20 py-2 border border-blue-200 rounded-xl text-xs bg-blue-50/40 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    autoFocus
                  />
                  <Mail className="w-4 h-4 text-blue-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <button
                    type="submit"
                    className="absolute right-1 top-1 bottom-1 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-colors"
                  >
                    Xác nhận
                  </button>
                </div>
              </form>
            )}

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
                hoặc đăng ký bằng Email
              </span>
            </div>
          </div>

          {/* Email / Password Form */}
          <form onSubmit={handleEmailSubmit} className="space-y-3">
            {error && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                {error}
              </div>
            )}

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
                    onClick={() => alert("Vui lòng đăng nhập nhanh bằng Gmail hoặc liên hệ qua email contact@cdha-cap-nhat.vn để được cấp lại mật khẩu.")}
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
          <div className="mt-6 pt-4 border-t border-slate-100 space-y-1.5 text-[11px] text-slate-500">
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
        </div>
      </div>
    </div>
  );
}
