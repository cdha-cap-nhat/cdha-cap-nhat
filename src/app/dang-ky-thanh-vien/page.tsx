"use client";

import React from "react";
import Link from "next/link";
import {
  Crown,
  Check,
  Zap,
  ShieldCheck,
  Sparkles,
  Clock,
  ArrowRight,
  Phone,
  Mail,
  HelpCircle,
  FileText,
  Video,
  Download,
  BookOpen,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function MembershipPackagesPage() {
  const { user, openRegisterModal, openLoginModal } = useAuth();

  const packages = [
    {
      id: "trial",
      name: "TRẢI NGHIỆM 7 NGÀY",
      price: "Miễn phí",
      duration: "7 Ngày dùng thử",
      badge: "Đăng ký Gmail",
      badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
      isPopular: false,
      isFree: true,
      description: "Dành riêng cho Bác sĩ & Học viên mới đăng nhập bằng tài khoản Gmail",
      features: [
        "Dùng thử miễn phí trọn vẹn 7 ngày",
        "Đăng nhập nhanh 1 chạm bằng Google (Gmail)",
        "Truy cập toàn bộ bài giảng và thư viện",
        "Đọc và tải bản dịch chuyên sâu RadioGraphics",
        "Học trên cả máy tính và điện thoại",
        "Mỗi tài khoản Gmail kích hoạt dùng thử 1 lần",
      ],
      buttonText: user ? "Đang sử dụng" : "Đăng ký bằng Gmail ngay",
      buttonAction: () => openRegisterModal("Trải nghiệm 7 ngày"),
    },
    {
      id: "regular",
      name: "HỘI VIÊN THƯỜNG",
      price: "199.000 ₫",
      duration: "3 Tháng",
      badge: "Cơ bản",
      badgeColor: "bg-slate-100 text-slate-700 border-slate-200",
      isPopular: false,
      isFree: false,
      description: "Phù hợp học viên đang trong đợt học hoặc ôn thi chuyên khoa",
      features: [
        "Truy cập toàn bộ bài giảng trong 3 tháng",
        "Xem đầy đủ video bài giảng và thủ thuật",
        "Tải tài liệu và PDF bài dịch chất lượng cao",
        "Cập nhật nội dung mới liên tục",
        "Hỗ trợ học tập trên máy tính và điện thoại",
      ],
      buttonText: "Đăng ký Gói Thường",
      buttonAction: () => openRegisterModal("Hội viên Thường (3 tháng)"),
    },
    {
      id: "gold",
      name: "TÀI KHOẢN GOLD",
      price: "299.000 ₫",
      duration: "6 Tháng",
      badge: "Khuyên Dùng ★",
      badgeColor: "bg-amber-500 text-white border-amber-600 shadow-md",
      isPopular: true,
      isFree: false,
      description: "Gói được bác sĩ lựa chọn nhiều nhất để trau dồi chuyên môn liên tục",
      features: [
        "Truy cập toàn bộ khóa học & bài giảng 6 tháng",
        "Xem đầy đủ video bài giảng phân tích ca lâm sàng",
        "Tài liệu & cập nhật bài báo mới xuất bản hàng tuần",
        "Được ưu tiên hỗ trợ học tập và giải đáp chuyên môn",
        "Tặng kèm danh mục Ebook CĐHA tuyển chọn",
      ],
      buttonText: "Đăng ký Gói Gold (299k)",
      buttonAction: () => openRegisterModal("Tài khoản Gold (6 tháng)"),
    },
    {
      id: "diamond",
      name: "TÀI KHOẢN KIM CƯƠNG",
      price: "499.000 ₫",
      duration: "12 Tháng (1 Năm)",
      badge: "Tiết kiệm 50%",
      badgeColor: "bg-indigo-100 text-indigo-800 border-indigo-200",
      isPopular: false,
      isFree: false,
      description: "Đồng hành trọn vẹn 1 năm thực hành và cập nhật kiến thức y khoa",
      features: [
        "Truy cập toàn bộ kho tư liệu trong 12 tháng",
        "Toàn quyền xem tất cả video bài giảng quốc tế",
        "Tải tài liệu không giới hạn tốc độ cao",
        "Ưu tiên hỗ trợ tìm kiếm & scan tài liệu theo yêu cầu",
        "Cập nhật tất cả các khóa học mới phát hành",
      ],
      buttonText: "Đăng ký Gói Kim Cương",
      buttonAction: () => openRegisterModal("Tài khoản Kim Cương (12 tháng)"),
    },
    {
      id: "lifetime",
      name: "HỘI VIÊN VĨNH VIỄN",
      price: "999.000 ₫",
      duration: "Trọn đời (Vĩnh viễn)",
      badge: "Vip Trọn Đời 👑",
      badgeColor: "bg-rose-500 text-white border-rose-600 shadow-lg",
      isPopular: false,
      isFree: false,
      description: "Truy cập trọn đời, một lần đăng ký duy nhất, học tập mãi mãi",
      features: [
        "Truy cập trọn đời, không giới hạn thời gian",
        "Toàn quyền truy cập tất cả khóa học hiện tại & tương lai",
        "Xem toàn bộ video bài giảng CĐHA chất lượng cao nhất",
        "Tải toàn bộ thư viện Ebook và Atlas chẩn đoán",
        "Hỗ trợ học tập ưu tiên 24/7 trực tiếp từ Bác sĩ quản trị",
        "Kích hoạt vĩnh viễn trên tài khoản Gmail của bạn",
      ],
      buttonText: "Đăng ký Gói Vĩnh Viễn",
      buttonAction: () => openRegisterModal("Hội viên Vĩnh Viễn (Trọn đời)"),
    },
  ];

  return (
    <div className="min-h-screen bg-[#fafafc] pt-28 pb-24 text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-blue-600 transition-colors">
            Trang chủ
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Các gói thành viên</span>
        </div>

        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold shadow-xs">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>Nâng cấp tri thức y khoa – Tiết kiệm hàng chục triệu đồng</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Các Gói Thành Viên{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-500">
              CĐHA | CẬP NHẬT
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Đăng nhập ngay bằng <strong>Gmail</strong> để trải nghiệm 7 ngày học tập miễn phí, hoặc chọn gói thành viên phù hợp để mở khóa toàn bộ video bài giảng và tài liệu y khoa chuyên sâu.
          </p>

          {/* User state banner */}
          {user ? (
            <div className="mt-4 inline-flex items-center gap-3 p-3 px-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>
                Bạn đang đăng nhập với Gmail: <strong>{user.email}</strong> (Gói hiện tại: <strong>{user.tierName}</strong>)
              </span>
              <Link
                href="/tai-khoan"
                className="font-bold underline hover:text-emerald-950 ml-1"
              >
                Xem tài khoản &rarr;
              </Link>
            </div>
          ) : (
            <div className="mt-4 inline-flex items-center gap-2">
              <button
                onClick={() => openRegisterModal("Trải nghiệm 7 ngày")}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all flex items-center gap-2"
              >
                {/* Google Icon */}
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"/>
                  <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
                  <path fill="#EA35" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
                </svg>
                <span>Đăng nhập Gmail nhận ngay 7 ngày VIP</span>
              </button>
            </div>
          )}
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-16">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative rounded-3xl p-6 flex flex-col justify-between transition-all duration-200 ${
                pkg.isPopular
                  ? "bg-white border-2 border-amber-500 shadow-xl ring-4 ring-amber-500/10 scale-[1.02] z-10"
                  : pkg.id === "lifetime"
                  ? "bg-gradient-to-b from-rose-50/50 via-white to-rose-50/30 border-2 border-rose-300 shadow-lg"
                  : "bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300"
              }`}
            >
              {/* Badge */}
              <div className="mb-4 flex items-center justify-between">
                <span
                  className={`px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider border ${pkg.badgeColor}`}
                >
                  {pkg.badge}
                </span>
                {pkg.id === "lifetime" && <Crown className="w-5 h-5 text-rose-500" />}
              </div>

              {/* Title & Price */}
              <div className="space-y-3 mb-6">
                <h3 className="text-base font-extrabold text-slate-900">{pkg.name}</h3>
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl sm:text-3xl font-black text-slate-900">
                      {pkg.price}
                    </span>
                  </div>
                  <span className="text-xs text-slate-500 font-medium">{pkg.duration}</span>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed min-h-[36px]">
                  {pkg.description}
                </p>
              </div>

              {/* Feature list */}
              <div className="border-t border-slate-100 pt-5 mb-6 flex-1">
                <ul className="space-y-2.5 text-xs text-slate-700">
                  {pkg.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <div>
                <button
                  type="button"
                  onClick={pkg.buttonAction}
                  className={`w-full py-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 shadow-xs ${
                    pkg.isPopular
                      ? "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-amber-500/25"
                      : pkg.id === "lifetime"
                      ? "bg-rose-600 hover:bg-rose-700 text-white shadow-rose-500/20"
                      : pkg.isFree
                      ? "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/20"
                      : "bg-slate-900 hover:bg-slate-800 text-white"
                  }`}
                >
                  <span>{pkg.buttonText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Feature Highlights Grid */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-sm mb-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl font-black text-slate-900 mb-2">
              Đặc Quyền Dành Cho Thành Viên CĐHA
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Nền tảng chia sẻ học thuật y khoa chất lượng cao, cập nhật từ các hiệp hội uy tín nhất thế giới
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center">
                <Video className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-900">Khóa Học Video Bài Giảng</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Xem trực tuyến toàn bộ chuỗi video bài giảng lâm sàng, hướng dẫn kỹ thuật siêu âm, CT, MRI từ các giáo sư đầu ngành.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-900">Bản Dịch RSNA RadioGraphics</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Được tiếp cận các bản dịch song ngữ Anh - Việt song song, chuẩn hóa thuật ngữ giải phẫu học và bệnh học chuyên sâu.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 flex items-center justify-center">
                <Download className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-900">Tải File PDF Gốc Không Giới Hạn</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Tốc độ tải nhanh qua Google Drive VIP, không quảng cáo, lưu trữ vĩnh viễn trên thiết bị cá nhân để ôn tập khi cần.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-900">Hỗ Trợ Học Tập Ưu Tiên</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Hỗ trợ giải đáp các ca khó, hỗ trợ tìm kiếm tài liệu hiếm theo yêu cầu của bác sĩ trong vòng 24 giờ.
              </p>
            </div>
          </div>
        </div>

        {/* Contact & Support Section (similar to bsphoncdha.com) */}
        <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-8 sm:p-10 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-black">
              Bạn Cần Tư Vấn Gói Hội Viên Hoặc Hỗ Trợ Kích Hoạt?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Liên hệ trực tiếp với Ban Quản Trị qua Hotline / Zalo hoặc Gmail để được kích hoạt tài khoản ngay lập tức.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs font-semibold text-slate-200">
              <span className="flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-emerald-400" />
                Hotline / Zalo: <strong>0982.855.594</strong>
              </span>
              <span className="flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-sky-400" />
                Gmail: <strong>contact@cdha-cap-nhat.vn</strong>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => openRegisterModal()}
              className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs sm:text-sm shadow-lg transition-all"
            >
              Đăng ký Gmail ngay
            </button>
            <a
              href="https://t.me/+gSNfEhY8rZxiZTk1"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl text-xs sm:text-sm border border-white/20 transition-all"
            >
              Nhắn tin Telegram
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
