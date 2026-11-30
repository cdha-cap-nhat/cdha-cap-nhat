"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Menu,
  X,
  ChevronDown,
  BookOpen,
  FileQuestion,
  User,
  Crown,
  LogOut,
  Bookmark,
  Sparkles,
  Mail,
} from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { POSTS } from "@/data/posts";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const router = useRouter();
  const { user, openLoginModal, openRegisterModal, logout } = useAuth();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const userDropdownRef = useRef<HTMLDivElement>(null);

  // Close user dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        userDropdownRef.current &&
        !userDropdownRef.current.contains(event.target as Node)
      ) {
        setUserDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Search filter
  const searchResults =
    searchQuery.trim().length > 1
      ? POSTS.filter(
          (p) =>
            p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.modality.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.categories.some((c) =>
              c.toLowerCase().includes(searchQuery.toLowerCase())
            )
        ).slice(0, 5)
      : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowSearchDropdown(false);
      router.push(`/?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-xs">
      {/* Top Header Branding Banner */}
      <div className="border-b border-slate-100 bg-slate-50/70 py-2.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Logo Title */}
          <Link href="/" className="group flex items-center gap-3">
            <img
              src="/logo.jpg"
              alt="CĐHA CẬP NHẬT Logo"
              className="w-10 h-10 sm:w-11 sm:h-11 object-contain rounded-full shadow-xs shrink-0 group-hover:scale-105 transition-transform bg-white border border-slate-200/80"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors uppercase">
                  CĐHA | CẬP NHẬT
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium italic">
                CĐHA Cập nhật qua các khoá học video bài giảng hàng đầu trên thế giới
              </p>
            </div>
          </Link>

          {/* Center/Right Top Controls: Search + Hotline + Account */}
          <div className="flex items-center justify-between md:justify-end gap-3 flex-wrap">
            {/* Quick Header Search Bar */}
            <div className="relative w-full sm:w-64 md:w-72">
              <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                <input
                  type="text"
                  placeholder="Tìm bài giảng, video..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSearchDropdown(true);
                  }}
                  onFocus={() => setShowSearchDropdown(true)}
                  className="w-full pl-8 pr-16 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 shadow-xs"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <button
                  type="submit"
                  className="absolute right-1 px-2 py-0.5 bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-semibold rounded transition-colors"
                >
                  Tìm
                </button>
              </form>

              {/* Live Search Popup */}
              {showSearchDropdown && searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-xl p-2 z-50 text-xs">
                  <div className="text-[10px] uppercase font-bold text-slate-400 px-2 py-1">
                    Bài giảng phù hợp:
                  </div>
                  {searchResults.map((post) => (
                    <Link
                      key={post.id}
                      href={`/bai-viet/${post.slug}`}
                      onClick={() => setShowSearchDropdown(false)}
                      className="block p-2 rounded-lg hover:bg-slate-50 text-slate-800 transition-colors truncate"
                    >
                      <span className="font-bold text-blue-600 block truncate">{post.title}</span>
                      <span className="text-[10px] text-slate-500">{post.specialty} • {post.date}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Support Badge */}
            <div className="hidden xl:flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[11px] text-blue-800 font-semibold">
              <Mail className="w-3.5 h-3.5 text-blue-600" />
              <span>Hỗ trợ: <strong>contact@cdha-cap-nhat.vn</strong></span>
            </div>

            {/* Member Account / Sign-In Button */}
            <div className="relative" ref={userDropdownRef}>
              {user ? (
                /* Authenticated State */
                <div className="relative">
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 p-1 pl-2 pr-3 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors text-left"
                  >
                    <img
                      src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=0284c7&color=fff&bold=true`}
                      alt={user.name}
                      className="w-7 h-7 rounded-full object-cover border border-white shadow-xs"
                    />
                    <div className="hidden sm:block">
                      <span className="text-xs font-bold text-slate-900 block truncate max-w-[110px]">
                        {user.name}
                      </span>
                      <span className="text-[10px] text-blue-700 font-semibold block leading-none">
                        {user.tierName}
                      </span>
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                  </button>

                  {/* Dropdown Menu */}
                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 z-50 text-xs animate-in fade-in duration-150">
                      <div className="px-4 py-2.5 border-b border-slate-100 bg-slate-50/50">
                        <p className="font-extrabold text-slate-900 truncate">{user.name}</p>
                        <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                        <div className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold">
                          <Crown className="w-3 h-3 text-amber-500" />
                          <span>{user.tierName}</span>
                        </div>
                      </div>

                      <div className="py-1">
                        <Link
                          href="/tai-khoan"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors font-semibold"
                        >
                          <User className="w-4 h-4 text-slate-400" />
                          <span>Tài khoản của tôi</span>
                        </Link>
                        <Link
                          href="/dang-ky-thanh-vien"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-amber-700 hover:bg-amber-50 font-bold transition-colors"
                        >
                          <Crown className="w-4 h-4 text-amber-500" />
                          <span>Gói hội viên &amp; Nâng cấp VIP</span>
                        </Link>
                        <Link
                          href="/tai-khoan"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center justify-between px-4 py-2 text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors font-semibold"
                        >
                          <span className="flex items-center gap-2">
                            <Bookmark className="w-4 h-4 text-slate-400" />
                            <span>Bài giảng đã lưu</span>
                          </span>
                          <span className="px-1.5 py-0.2 rounded-full bg-slate-100 text-[10px] text-slate-600 font-bold">
                            {user.bookmarks.length}
                          </span>
                        </Link>
                      </div>

                      <div className="border-t border-slate-100 pt-1 mt-1">
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            logout();
                          }}
                          className="w-full flex items-center gap-2 px-4 py-2 text-rose-600 hover:bg-rose-50 transition-colors font-semibold text-left"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Đăng xuất tài khoản</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* Guest State: 1-click Google Sign-in / Member Registration */
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openLoginModal()}
                    className="flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-all"
                  >
                    {/* Google G Logo */}
                    <svg className="w-4 h-4 shrink-0 bg-white rounded-full p-0.5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
                      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"/>
                      <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
                      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
                    </svg>
                    <span>Đăng nhập Gmail</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between">
          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1 py-1 text-xs font-bold uppercase tracking-wider text-slate-700">
            <Link
              href="/"
              className="px-3.5 py-2.5 rounded-lg hover:text-blue-600 hover:bg-blue-50 transition-colors"
            >
              Trang chủ
            </Link>

            {/* Dropdown Chuyên ngành CĐHA */}
            <div
              className="relative group"
              onMouseEnter={() => setActiveDropdown("chuyen-nganh")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className="flex items-center gap-1 px-3.5 py-2.5 rounded-lg hover:text-blue-600 hover:bg-blue-50 transition-colors text-blue-700 bg-blue-50/60"
              >
                <span>Chuyên ngành CĐHA</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {activeDropdown === "chuyen-nganh" && (
                <div className="absolute top-full left-0 w-60 bg-white border border-slate-200 rounded-xl shadow-lg py-1.5 z-50 animate-in fade-in duration-150 normal-case">
                  {CATEGORIES.filter((c) => c.id !== "all").map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/?cat=${cat.slug}`}
                      className="block px-4 py-2 text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-600 font-semibold transition-colors"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Direct Link to ESR Curriculum */}
            <Link
              href="/?cat=esr"
              className="px-3.5 py-2.5 rounded-lg text-emerald-700 hover:text-emerald-800 hover:bg-emerald-50 transition-colors flex items-center gap-1.5 font-extrabold"
            >
              <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
              <span>Giáo trình ESR</span>
              <span className="px-1.5 py-0.5 rounded-full bg-emerald-600 text-white text-[9px] font-black">
                31 Cuốn
              </span>
            </Link>

            {/* Membership Packages Nav Item */}
            <Link
              href="/dang-ky-thanh-vien"
              className="px-3.5 py-2.5 rounded-lg text-amber-700 hover:text-amber-800 hover:bg-amber-50 transition-colors flex items-center gap-1.5 font-extrabold"
            >
              <Crown className="w-3.5 h-3.5 text-amber-500" />
              <span>Gói Thành Viên</span>
              <span className="px-1.5 py-0.5 rounded-full bg-amber-500 text-white text-[9px] font-black uppercase">
                Ưu Đãi
              </span>
            </Link>

            <Link
              href="/yeu-cau-sach"
              className="px-3.5 py-2.5 rounded-lg hover:text-blue-600 hover:bg-blue-50 transition-colors flex items-center gap-1.5"
            >
              <FileQuestion className="w-3.5 h-3.5 text-blue-600" />
              <span>Yêu cầu tài liệu</span>
            </Link>
          </nav>

          {/* Right link: All categories library */}
          <div className="hidden lg:flex items-center gap-3 py-2">
            <Link
              href="/danh-muc"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-600 text-xs font-bold transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Kho Ebook Y Khoa</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center justify-between w-full py-2.5">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
              Menu danh mục CĐHA
            </span>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 py-3 space-y-1.5 text-xs font-semibold text-slate-800 animate-in fade-in slide-in-from-top-2 duration-150">
            {/* Mobile Auth Button */}
            <div className="p-2 bg-slate-50 rounded-xl mb-2">
              {user ? (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=0284c7&color=fff&bold=true`}
                      alt={user.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-bold text-slate-900">{user.name}</p>
                      <p className="text-[10px] text-blue-600">{user.tierName}</p>
                    </div>
                  </div>
                  <Link
                    href="/tai-khoan"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold"
                  >
                    Xem
                  </Link>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openLoginModal();
                  }}
                  className="w-full py-2 bg-blue-600 text-white font-bold rounded-lg flex items-center justify-center gap-2 shadow-xs"
                >
                  <svg className="w-4 h-4 shrink-0 bg-white rounded-full p-0.5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"/>
                    <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
                  </svg>
                  <span>Đăng nhập Gmail (Nhận 7 ngày VIP)</span>
                </button>
              )}
            </div>

            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 font-semibold"
            >
              Trang chủ
            </Link>

            <Link
              href="/?cat=esr"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg bg-emerald-50 text-emerald-800 font-bold hover:bg-emerald-100 flex items-center justify-between"
            >
              <span>🇪🇺 Giáo Trình Toàn Diện ESR</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-black">
                31 Cuốn
              </span>
            </Link>

            <Link
              href="/dang-ky-thanh-vien"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-amber-700 font-bold hover:bg-amber-50"
            >
              👑 Các Gói Thành Viên &amp; Bảng Giá
            </Link>

            <div className="px-3 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              8 Chuyên ngành CĐHA
            </div>
            <div className="grid grid-cols-2 gap-1 pl-3">
              {CATEGORIES.filter((c) => c.id !== "all").map((cat) => (
                <Link
                  key={cat.id}
                  href={`/?cat=${cat.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 text-slate-600 hover:text-blue-600"
                >
                  • {cat.name}
                </Link>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-100 px-3 space-y-1.5">
              <Link
                href="/danh-muc"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-blue-600 font-bold"
              >
                📚 Kho Ebook Y Khoa
              </Link>
              <Link
                href="/yeu-cau-sach"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-slate-700 font-bold"
              >
                ✍️ Gửi yêu cầu tài liệu &amp; bài giảng
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
