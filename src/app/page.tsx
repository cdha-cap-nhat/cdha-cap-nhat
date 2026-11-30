"use client";

import React, { useState, useMemo, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Calendar,
  User,
  Eye,
  ChevronRight,
  Search,
  BookOpen,
  FolderOpen,
  Clock,
  ArrowRight,
  Sparkles,
  FileText,
  Video,
  FileQuestion,
  Crown,
} from "lucide-react";
import { POSTS } from "@/data/posts";
import { CATEGORIES } from "@/data/categories";
import { useAuth } from "@/context/AuthContext";

function HomePageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, openRegisterModal } = useAuth();

  const currentCat = searchParams.get("cat") || "";
  const currentQuery = searchParams.get("q") || "";

  const [sidebarSearch, setSidebarSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 9;

  // Filter posts based on search params (newest first)
  const filteredPosts = useMemo(() => {
    return POSTS.filter((post) => {
      // Filter by category
      if (currentCat) {
        if (currentCat === "esr" || currentCat === "giao-trinh-esr") {
          const matchEsr = post.categorySlugs.includes("esr") || post.categories.includes("ESR");
          if (!matchEsr) return false;
          return true;
        }

        const isChestCardio = currentCat === "tim-mach-long-nguc" || currentCat === "nguc" || currentCat === "tim-mach";
        const matchSpecialty = isChestCardio
          ? (post.specialtySlug === "tim-mach-long-nguc" || post.specialtySlug === "nguc" || post.specialtySlug === "tim-mach")
          : post.specialtySlug === currentCat;
        const matchCategory = isChestCardio
          ? (post.categorySlugs.includes("tim-mach-long-nguc") || post.categorySlugs.includes("nguc") || post.categorySlugs.includes("tim-mach") || post.categorySlugs.includes("long-nguc"))
          : post.categorySlugs.includes(currentCat);
        if (!matchSpecialty && !matchCategory) return false;
      }

      // Search query
      if (currentQuery.trim()) {
        const q = currentQuery.toLowerCase();
        const matchTitle = post.title.toLowerCase().includes(q);
        const matchExcerpt = post.excerpt.toLowerCase().includes(q);
        const matchSpec = post.specialty.toLowerCase().includes(q);
        const matchCat = post.categories.some((c) => c.toLowerCase().includes(q));
        if (!matchTitle && !matchExcerpt && !matchSpec && !matchCat) return false;
      }

      return true;
    });
  }, [currentCat, currentQuery]);

  // Pagination logic
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage) || 1;
  const paginatedPosts = useMemo(() => {
    const startIndex = (currentPage - 1) * postsPerPage;
    return filteredPosts.slice(startIndex, startIndex + postsPerPage);
  }, [filteredPosts, currentPage, postsPerPage]);

  const handleSidebarSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (sidebarSearch.trim()) {
      router.push(`/?q=${encodeURIComponent(sidebarSearch.trim())}`);
    }
  };

  const getActiveFilterTitle = () => {
    if (currentQuery) return `Kết quả tìm kiếm cho: "${currentQuery}"`;
    if (currentCat) {
      if (currentCat === "esr" || currentCat === "giao-trinh-esr") {
        return "Trọn bộ Giáo trình Điện quang Châu Âu (ESR - 31 Chuyên đề)";
      }
      if (currentCat === "tim-mach-long-nguc" || currentCat === "nguc" || currentCat === "tim-mach") {
        return "Chuyên ngành: Tim mạch & Lồng ngực";
      }
      const catObj = CATEGORIES.find((c) => c.slug === currentCat);
      return `Chuyên ngành: ${catObj ? catObj.name : currentCat}`;
    }
    return "Khoá học & Video bài giảng mới nhất";
  };

  const recentPosts = POSTS.slice(0, 5);

  return (
    <div className="min-h-screen bg-[#fafafc] text-slate-800 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Active Filter Title Banner if filtered */}
        {(currentCat || currentQuery) && (
          <div className="mb-6 p-4 rounded-xl bg-blue-50/80 border border-blue-200/80 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-blue-900 font-bold">
              <FolderOpen className="w-4 h-4 text-blue-600" />
              <span>{getActiveFilterTitle()}</span>
              <span className="text-xs font-normal text-blue-700">({filteredPosts.length} bài giảng)</span>
            </div>
            <Link
              href="/"
              className="text-xs font-bold text-blue-600 hover:text-blue-800 hover:underline shrink-0"
            >
              Xem tất cả bài giảng ✕
            </Link>
          </div>
        )}

        {/* 2-Column Layout */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* LEFT COLUMN: Main Post Feed (70%) */}
          <main className="w-full lg:w-[68%] xl:w-[70%] space-y-8">
            {/* Member Callout Banner (Inspired by bsphoncdha.com) */}
            <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 text-white shadow-lg relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-5 border border-blue-800/40">
              <div className="space-y-1.5 text-center sm:text-left z-10">
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[10px] font-black border border-amber-400/30 uppercase tracking-wider">
                  <Crown className="w-3.5 h-3.5 text-amber-400" />
                  <span>Đặc quyền Hội viên Bác sĩ CĐHA</span>
                </div>
                <h3 className="text-base sm:text-xl font-black text-white tracking-tight">
                  Đăng Ký Thành Viên Bằng Gmail – Nhận Ngay 7 Ngày VIP Miễn Phí
                </h3>
                <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
                  Mở khóa trọn bộ bài giảng video CĐHA, tải bản dịch RadioGraphics PDF phân giải cao không giới hạn &amp; lưu bài học yêu thích.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0 z-10">
                <button
                  type="button"
                  onClick={() => openRegisterModal("Trải nghiệm 7 ngày")}
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-black text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 hover:scale-[1.02] active:scale-95"
                >
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"/>
                    <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
                  </svg>
                  <span>{user ? "Xem gói thành viên" : "Đăng ký Gmail ngay"}</span>
                </button>
              </div>
            </div>

            {paginatedPosts.length > 0 ? (
              <div className="space-y-8">
                {paginatedPosts.map((post) => (
                  <article
                    key={post.id}
                    className="group bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col sm:flex-row gap-4 sm:gap-6 items-start"
                  >
                    {/* Left: Compact Thumbnail Image */}
                    <div className="relative w-full sm:w-48 md:w-56 shrink-0 aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 shadow-xs">
                      <Link href={`/bai-viet/${post.slug}`} className="block w-full h-full">
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </Link>
                      <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1">
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wide bg-blue-600 text-white shadow-xs">
                          {post.specialty}
                        </span>
                        {post.modality && (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wide bg-slate-900/80 backdrop-blur-xs text-white">
                            {post.modality}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Right: Content & Title */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between self-stretch py-0.5">
                      <div className="space-y-2.5">
                        {/* Meta */}
                        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                          <div className="flex items-center gap-1.5 truncate max-w-[220px]">
                            <User className="w-3.5 h-3.5 shrink-0" />
                            <span className="font-semibold text-slate-700 truncate">{post.author}</span>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{post.date}</span>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <Eye className="w-3.5 h-3.5" />
                            <span>{post.views.toLocaleString()} lượt xem</span>
                          </div>
                        </div>

                        {/* Title */}
                        <h2 className="text-base sm:text-lg lg:text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug line-clamp-2">
                          <Link href={`/bai-viet/${post.slug}`}>
                            {post.title}
                          </Link>
                        </h2>

                        {/* Excerpt */}
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2 sm:line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>

                      {/* Action */}
                      <div className="pt-3 mt-3 flex items-center justify-between border-t border-slate-100 text-xs">
                        <Link
                          href={`/bai-viet/${post.slug}`}
                          className="inline-flex items-center gap-1.5 font-bold text-blue-600 hover:text-blue-700 uppercase tracking-wider group/link"
                        >
                          <span>Xem chi tiết bài giảng</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                        </Link>
                        <span className="text-slate-400 font-medium">{post.readTime}</span>
                      </div>
                    </div>
                  </article>
                ))}

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 pt-4">
                    {currentPage > 1 && (
                      <button
                        onClick={() => {
                          setCurrentPage(currentPage - 1);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="px-3.5 h-9 rounded-lg text-xs font-bold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
                      >
                        ← Trang trước
                      </button>
                    )}
                    {Array.from({ length: totalPages }).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setCurrentPage(i + 1);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className={`w-9 h-9 rounded-lg text-xs font-bold transition-all ${
                          currentPage === i + 1
                            ? "bg-blue-600 text-white shadow-xs"
                            : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                    {currentPage < totalPages && (
                      <button
                        onClick={() => {
                          setCurrentPage(currentPage + 1);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="px-3.5 h-9 rounded-lg text-xs font-bold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
                      >
                        Tiếp theo →
                      </button>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto shadow-xs">
                  <Video className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  Chưa có video bài giảng nào được đăng tải
                </h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                  Hệ thống đang chuẩn bị và cập nhật các video bài giảng, khóa học Chẩn đoán hình ảnh hàng đầu thế giới. Bạn có thể gửi yêu cầu bài giảng để chúng tôi ưu tiên cập nhật sớm nhất!
                </p>
                <div className="pt-2 flex items-center justify-center gap-3">
                  <Link
                    href="/yeu-cau-sach"
                    className="px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors shadow-xs"
                  >
                    Gửi yêu cầu bài giảng
                  </Link>
                  <Link
                    href="/danh-muc"
                    className="px-4 py-2 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200 transition-colors"
                  >
                    Khám phá thư viện Ebook
                  </Link>
                </div>
              </div>
            )}
          </main>

          {/* RIGHT COLUMN: Sidebar (30%) */}
          <aside className="w-full lg:w-[32%] xl:w-[30%] space-y-6 shrink-0">
            {/* Widget: Các Gói Thành Viên & Đăng ký Gmail (Inspired by bsphoncdha.com) */}
            <div className="bg-gradient-to-br from-amber-500/10 via-white to-orange-500/10 rounded-2xl border border-amber-300/80 p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-amber-900 font-extrabold text-xs uppercase tracking-wider">
                  <Crown className="w-4 h-4 text-amber-500" />
                  <span>Hội Viên CĐHA</span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-black uppercase">
                  VIP
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-snug">
                Đăng nhập bằng <strong>Gmail</strong> để trải nghiệm 7 ngày VIP miễn phí. Mở khóa toàn bộ bài giảng và tải tài liệu không giới hạn.
              </p>
              <div className="space-y-2 pt-1">
                <button
                  type="button"
                  onClick={() => openRegisterModal("Trải nghiệm 7 ngày")}
                  className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-colors"
                >
                  <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"/>
                    <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
                  </svg>
                  <span>{user ? "Tài khoản của bạn" : "Đăng ký qua Gmail"}</span>
                </button>
                <Link
                  href="/dang-ky-thanh-vien"
                  className="block w-full py-2 rounded-xl bg-white border border-amber-300 text-amber-800 font-bold text-xs text-center hover:bg-amber-50 transition-colors"
                >
                  Xem bảng giá 5 gói hội viên &rarr;
                </Link>
              </div>
            </div>

            {/* Widget 1: Search */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-3 flex items-center gap-2 pb-2 border-b border-slate-100">
                <span className="w-1 h-3.5 bg-blue-600 rounded-full" />
                Tìm kiếm bài giảng
              </h3>
              <form onSubmit={handleSidebarSearch} className="relative flex items-center">
                <input
                  type="text"
                  placeholder="Tìm bài giảng, video, chuyên đề..."
                  value={sidebarSearch}
                  onChange={(e) => setSidebarSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </form>
            </div>

            {/* Widget 2: Khám Phá Các Chuyên Ngành CĐHA (8 chuyên ngành) */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-3 flex items-center gap-2 pb-2 border-b border-slate-100">
                <span className="w-1 h-3.5 bg-blue-600 rounded-full" />
                KHÁM PHÁ CÁC CHUYÊN NGÀNH CĐHA
              </h3>
              <div className="space-y-1">
                {CATEGORIES.filter((c) => c.id !== "all").map((cat) => {
                  const count = POSTS.filter((p) => {
                    if (cat.slug === "tim-mach-long-nguc") {
                      return (
                        p.specialtySlug === "tim-mach-long-nguc" ||
                        p.specialtySlug === "nguc" ||
                        p.specialtySlug === "tim-mach" ||
                        p.categorySlugs.includes("tim-mach-long-nguc") ||
                        p.categorySlugs.includes("nguc") ||
                        p.categorySlugs.includes("tim-mach")
                      );
                    }
                    return p.specialtySlug === cat.slug || p.categorySlugs.includes(cat.slug);
                  }).length;
                  const isCurrent =
                    currentCat === cat.slug ||
                    (cat.slug === "tim-mach-long-nguc" && (currentCat === "nguc" || currentCat === "tim-mach"));

                  return (
                    <Link
                      key={cat.id}
                      href={`/?cat=${cat.slug}`}
                      className={`flex items-center justify-between py-2 px-3 rounded-lg text-xs font-semibold transition-all ${
                        isCurrent
                          ? "bg-blue-600 text-white font-bold shadow-xs"
                          : "text-slate-700 hover:bg-slate-100 hover:text-blue-600"
                      }`}
                    >
                      <span className="truncate">{cat.name}</span>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                          isCurrent ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {count}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Widget 3: Bài Giảng Mới Nhất (hiện khi có bài) */}
            {recentPosts.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-3 flex items-center gap-2 pb-2 border-b border-slate-100">
                  <span className="w-1 h-3.5 bg-blue-600 rounded-full" />
                  Bài giảng mới nhất
                </h3>
                <div className="space-y-3.5">
                  {recentPosts.map((post) => (
                    <Link
                      key={post.id}
                      href={`/bai-viet/${post.slug}`}
                      className="group flex items-start gap-3 text-xs"
                    >
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="w-14 h-14 rounded-lg object-cover shrink-0 bg-slate-100 group-hover:scale-105 transition-transform"
                      />
                      <div className="min-w-0 flex-1">
                        <h4 className="font-bold text-slate-800 group-hover:text-blue-600 line-clamp-2 leading-snug mb-1 transition-colors">
                          {post.title}
                        </h4>
                        <span className="text-[10px] text-slate-400 block">
                          {post.date}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Widget 4: Yêu cầu bài giảng & Ebook Banner */}
            <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-6 shadow-md space-y-3">
              <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                <FileQuestion className="w-5 h-5 text-white" />
              </div>
              <h4 className="font-bold text-sm leading-snug">Yêu Cầu Khoá Học & Video Bài Giảng</h4>
              <p className="text-xs text-blue-100 leading-relaxed">
                Bạn đang tìm kiếm khoá học hoặc bài giảng chuyên sâu nào? Hãy gửi yêu cầu để ban biên tập CĐHA cập nhật sớm nhất.
              </p>
              <Link
                href="/yeu-cau-sach"
                className="inline-block w-full py-2.5 rounded-xl bg-white text-blue-700 font-bold text-xs text-center hover:bg-blue-50 transition-colors shadow-xs"
              >
                Gửi yêu cầu bài giảng
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 pt-20 text-center text-slate-400">Đang tải bài giảng...</div>}>
      <HomePageContent />
    </Suspense>
  );
}
