"use client";

import React from "react";
import Link from "next/link";
import {
  Crown,
  Check,
  Zap,
  ShieldCheck,
  Download,
  BookOpen,
  Video,
  Clock,
  Sparkles,
  ArrowRight,
  Phone,
  Mail,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function VipUpgradePage() {
  const { user, openRegisterModal } = useAuth();

  const perks = [
    { title: "Đăng nhập nhanh 1 chạm bằng Google (Gmail)", desc: "Tự động kích hoạt 7 ngày trải nghiệm VIP miễn phí ngay lập tức" },
    { title: "Tải không giới hạn 15.000+ Ebook & PDF RadioGraphics", desc: "Toàn bộ tài liệu y khoa chất lượng cao nhất, bản dịch chuyên sâu" },
    { title: "Truy cập trọn bộ Khóa học Video CĐHA", desc: "Xem không giới hạn các chuỗi video bài giảng lâm sàng & kỹ thuật thực hành" },
    { title: "Đường truyền VIP Google Drive", desc: "Tốc độ tải cực nhanh, lưu trữ vĩnh viễn trên thiết bị cá nhân" },
    { title: "Đặc quyền Yêu cầu tài liệu ưu tiên", desc: "Đội ngũ CĐHA Cập Nhật hỗ trợ tìm kiếm và scan sách theo yêu cầu trong 24 giờ" },
    { title: "Cập nhật bài giảng mới trọn đời", desc: "Tự động tiếp cận các bài báo và khuyến cáo đồng thuận mới nhất" },
  ];

  return (
    <div className="min-h-screen bg-[#fafafc] pt-28 pb-24 text-slate-800">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-700 text-xs font-bold">
            <Crown className="w-4 h-4 text-amber-500" />
            <span>Chương trình thành viên Bác sĩ &amp; Học viên CĐHA</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Nâng Cấp Hội Viên <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500">VIP CĐHA</span>
          </h1>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Mở khóa kho tàng tri thức y khoa và video bài giảng hàng đầu thế giới. Tiết kiệm hàng chục triệu đồng chi phí mua tài liệu ngoại văn.
          </p>
        </div>

        {/* Pricing Cards Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          {/* Free Tier */}
          <div className="rounded-3xl bg-white border border-slate-200 p-8 shadow-sm flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Trải Nghiệm 7 Ngày</h3>
                <p className="text-xs text-slate-400 mt-1">Dành cho thành viên đăng nhập bằng Gmail</p>
              </div>

              <div className="text-3xl font-extrabold text-slate-800">
                Miễn phí <span className="text-xs font-normal text-slate-500">/ 7 Ngày trải nghiệm</span>
              </div>

              <ul className="space-y-3.5 text-xs text-slate-600">
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  Đăng nhập 1 chạm nhanh chóng bằng Gmail
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  Đọc toàn bộ bài dịch chuyên đề RadioGraphics
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  Tải thử nghiệm tài liệu và PDF chuẩn
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  Lưu bài giảng yêu thích vào tài khoản cá nhân
                </li>
              </ul>
            </div>

            <div className="pt-8">
              <button
                type="button"
                onClick={() => openRegisterModal("Trải nghiệm 7 ngày")}
                className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-center text-xs font-bold shadow-xs transition-colors"
              >
                {user ? "Bạn đang là Thành Viên" : "Đăng nhập Gmail nhận 7 ngày VIP"}
              </button>
            </div>
          </div>

          {/* VIP Package Card */}
          <div className="relative rounded-3xl bg-gradient-to-br from-amber-50/70 via-white to-orange-50/50 border-2 border-amber-400 p-8 shadow-xl flex flex-col justify-between">
            <div className="absolute -top-3.5 right-6 px-4 py-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-black uppercase tracking-wider shadow-lg">
              Khuyên dùng
            </div>

            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2">
                  <Crown className="w-6 h-6 text-amber-500" />
                  <h3 className="text-xl font-extrabold text-slate-900">Hội Viên VIP Toàn Diện</h3>
                </div>
                <p className="text-xs text-slate-500 mt-1">Toàn quyền tải không giới hạn mọi tài liệu &amp; video</p>
              </div>

              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-amber-600">
                    Chỉ từ 199.000 ₫
                  </span>
                </div>
                <span className="text-xs text-slate-500 block mt-1">Nhiều gói linh hoạt: 3 tháng, 6 tháng, 12 tháng hoặc Vĩnh viễn</span>
              </div>

              <ul className="space-y-3.5 text-xs text-slate-800">
                {perks.map((p, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-500 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" />
                    </div>
                    <div>
                      <strong className="text-slate-900 block">{p.title}</strong>
                      <span className="text-[11px] text-slate-500">{p.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8">
              <Link
                href="/dang-ky-thanh-vien"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 text-white font-extrabold text-sm shadow-xl shadow-orange-500/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <Crown className="w-5 h-5" />
                <span>Xem Bảng Giá &amp; Các Gói Thành Viên</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Guarantees */}
        <div className="max-w-2xl mx-auto text-center space-y-3 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center justify-center gap-2 text-emerald-600 font-bold text-xs uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" /> Cam kết chất lượng từ CĐHA | CẬP NHẬT
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Hỗ trợ kích hoạt tức thì. Nếu cần tư vấn thêm về gói hội viên, vui lòng liên hệ trực tiếp qua Zalo / Hotline: <strong>0982.855.594</strong> hoặc Gmail: <strong>contact@cdha-cap-nhat.vn</strong> để được hỗ trợ chu đáo.
          </p>
        </div>
      </div>
    </div>
  );
}
