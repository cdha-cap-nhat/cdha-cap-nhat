"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  User,
  Crown,
  Calendar,
  Mail,
  ShieldCheck,
  Bookmark,
  LogOut,
  Sparkles,
  ArrowRight,
  BookOpen,
  Phone,
  Clock,
  Layers,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { POSTS } from "@/data/posts";

export default function AccountPage() {
  const { user, openLoginModal, openRegisterModal, logout, toggleBookmark } = useAuth();
  const [activeTab, setActiveTab] = useState<"profile" | "bookmarks">("profile");

  // Fetch bookmarked posts
  const bookmarkedPosts = user
    ? POSTS.filter((p) => user.bookmarks.includes(p.slug))
    : [];

  if (!user) {
    return (
      <div className="min-h-screen bg-[#fafafc] pt-32 pb-24 text-slate-800">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-sm space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center mx-auto text-blue-600">
              <User className="w-8 h-8" />
            </div>

            <h1 className="text-2xl font-black text-slate-900">
              Tài Khoản Thành Viên
            </h1>
            <p className="text-xs text-slate-500 leading-relaxed">
              Vui lòng đăng nhập bằng tài khoản <strong>Google (Gmail)</strong> để quản lý thông tin hội viên, xem gói sử dụng và các bài giảng bạn đã lưu.
            </p>

            <div className="space-y-3 pt-2">
              <button
                onClick={() => openLoginModal()}
                className="w-full py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"/>
                  <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
                </svg>
                <span>Đăng nhập bằng Gmail ngay</span>
              </button>

              <button
                onClick={() => openRegisterModal()}
                className="w-full py-3 px-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-xs transition-colors"
              >
                Chưa có tài khoản? Đăng ký nhận 7 ngày VIP
              </button>
            </div>

            <div className="pt-4 border-t border-slate-100 text-[11px] text-slate-400">
              Xem bảng giá <Link href="/dang-ky-thanh-vien" className="text-blue-600 font-semibold hover:underline">các gói thành viên CĐHA</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafafc] pt-28 pb-24 text-slate-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* User Card Header */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm mb-8 flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <img
              src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=0284c7&color=fff&bold=true`}
              alt={user.name}
              className="w-20 h-20 rounded-full border-4 border-blue-50 shadow-sm object-cover"
            />
            <div className="space-y-1">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-slate-900">{user.name}</h1>
                <span className="px-3 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[11px] font-extrabold uppercase tracking-wide">
                  {user.tierName}
                </span>
              </div>
              <p className="text-xs text-slate-500 flex items-center justify-center sm:justify-start gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>{user.email}</span>
                <span className="text-slate-300">•</span>
                <span className="text-[11px] text-emerald-600 font-semibold">
                  (Đã xác thực qua Google)
                </span>
              </p>
              <div className="pt-1 flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  Gia nhập: {user.joinedDate}
                </span>
                {user.expiresDate && (
                  <span className="flex items-center gap-1 text-amber-700 font-semibold bg-amber-50 px-2 py-0.5 rounded-md">
                    <Clock className="w-3.5 h-3.5 text-amber-500" />
                    Hạn dùng: {user.expiresDate}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/dang-ky-thanh-vien"
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-xs shadow-md shadow-orange-500/20 transition-all flex items-center gap-1.5"
            >
              <Crown className="w-4 h-4" />
              <span>Nâng Cấp Gói VIP</span>
            </Link>
            <button
              onClick={logout}
              className="p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:text-rose-600 hover:bg-rose-50 transition-colors"
              title="Đăng xuất"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-slate-200 mb-6 gap-2">
          <button
            onClick={() => setActiveTab("profile")}
            className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-2 ${
              activeTab === "profile"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Thông tin quyền lợi & Gói hội viên</span>
          </button>
          <button
            onClick={() => setActiveTab("bookmarks")}
            className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-2 ${
              activeTab === "bookmarks"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <Bookmark className="w-4 h-4" />
            <span>Bài giảng đã lưu ({bookmarkedPosts.length})</span>
          </button>
        </div>

        {/* Tab 1: Profile & Tier info */}
        {activeTab === "profile" && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <h3 className="font-extrabold text-base text-slate-900 mb-4 flex items-center gap-2">
                <Crown className="w-5 h-5 text-amber-500" />
                <span>Quyền Lợi Thành Viên Đang Kích Hoạt</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                  <span className="font-bold text-slate-800 block">Đọc &amp; Học bài giảng</span>
                  <span className="text-emerald-600 font-semibold">✓ Không giới hạn</span>
                  <p className="text-[11px] text-slate-500">Tiếp cận toàn bộ bài giảng RadioGraphics song ngữ.</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                  <span className="font-bold text-slate-800 block">Tải PDF Gốc RSNA</span>
                  <span className="text-emerald-600 font-semibold">✓ Tải trực tiếp</span>
                  <p className="text-[11px] text-slate-500">Tốc độ cao qua đường truyền VIP không giới hạn.</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                  <span className="font-bold text-slate-800 block">Hỗ trợ học tập</span>
                  <span className="text-blue-600 font-semibold">✓ Bác sĩ trực tuyến</span>
                  <p className="text-[11px] text-slate-500">Hotline &amp; Zalo: 0982.855.594</p>
                </div>
              </div>
            </div>

            {/* Upgrade Recommendation */}
            <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-3xl text-white p-6 sm:p-8 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center sm:text-left">
                <div className="inline-block px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-[11px] font-bold border border-amber-400/30">
                  Gói Hội Viên Vĩnh Viễn
                </div>
                <h4 className="text-lg sm:text-xl font-bold">Nâng Cấp Trọn Đời Không Giới Hạn</h4>
                <p className="text-xs text-slate-300 max-w-lg">
                  Đồng hành cùng nền tảng với mức phí ưu đãi 999.000 ₫ cho trọn đời. Không cần gia hạn, toàn quyền truy cập tất cả bài giảng và Ebook mới xuất bản.
                </p>
              </div>
              <Link
                href="/dang-ky-thanh-vien"
                className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs sm:text-sm shrink-0 transition-colors shadow-md"
              >
                Xem chi tiết các gói &rarr;
              </Link>
            </div>
          </div>
        )}

        {/* Tab 2: Bookmarked posts */}
        {activeTab === "bookmarks" && (
          <div>
            {bookmarkedPosts.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center shadow-sm space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                  <Bookmark className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-base text-slate-800">Chưa có bài giảng nào được lưu</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                  Khi đọc bất kỳ bài viết nào, hãy bấm nút <strong>"Lưu bài giảng"</strong> để dễ dàng ôn tập và tìm lại tại đây.
                </p>
                <Link
                  href="/"
                  className="inline-block px-5 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 transition-colors"
                >
                  Khám phá bài giảng ngay
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {bookmarkedPosts.map((post) => (
                  <div
                    key={post.id}
                    className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex gap-4 items-start"
                  >
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-20 h-20 rounded-xl object-cover shrink-0 bg-slate-100"
                    />
                    <div className="flex-1 min-w-0 space-y-1">
                      <span className="text-[10px] text-blue-600 font-bold uppercase tracking-wider block">
                        {post.specialty}
                      </span>
                      <Link
                        href={`/bai-viet/${post.slug}`}
                        className="font-bold text-xs text-slate-900 hover:text-blue-600 line-clamp-2 leading-snug transition-colors"
                      >
                        {post.title}
                      </Link>
                      <div className="pt-1 flex items-center justify-between text-[11px] text-slate-400">
                        <span>{post.date}</span>
                        <button
                          onClick={() => toggleBookmark(post.slug)}
                          className="text-rose-500 hover:underline"
                        >
                          Bỏ lưu
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
