import React from "react";
import Link from "next/link";
import {
  Mail,
  Send,
  HeartHandshake,
  ShieldCheck,
  Video,
  Phone,
  Crown,
  User,
  Sparkles,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 pt-16 border-t border-slate-800 text-slate-400 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12">
          {/* Brand info & Contact details (similar to bsphoncdha.com) */}
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <img
                src="/logo.jpg"
                alt="CĐHA CẬP NHẬT Logo"
                className="w-11 h-11 object-contain rounded-full shrink-0 shadow-sm bg-white p-0.5 border border-slate-700"
              />
              <div>
                <span className="block text-base font-extrabold text-white tracking-tight uppercase">
                  CĐHA | CẬP NHẬT
                </span>
                <span className="text-xs text-blue-400 font-medium italic block">
                  CĐHA Cập nhật qua các khoá học video bài giảng hàng đầu trên thế giới
                </span>
              </div>
            </Link>

            <p className="text-xs leading-relaxed text-slate-400">
              Chuyên trang tổng hợp các khoá học, video bài giảng và tài liệu Chẩn đoán hình ảnh chuyên sâu từ các trường đại học và hiệp hội điện quang hàng đầu trên thế giới (RSNA, ACR, ISUOG, ESR). Nền tảng chia sẻ học thuật y khoa phi thương mại.
            </p>

            {/* Direct Contact Info */}
            <div className="space-y-1.5 text-xs text-slate-300 pt-1">
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Hotline / Zalo: <strong className="text-white">0982.855.594</strong></span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>Gmail: <strong className="text-white">contact@cdha-cap-nhat.vn</strong></span>
              </p>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <a
                href="mailto:contact@cdha-cap-nhat.vn"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-blue-600 transition-colors"
                title="Email liên hệ"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://t.me/+gSNfEhY8rZxiZTk1"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#229ED9] hover:bg-[#229ED9]/20 transition-colors"
                title="Kênh Telegram"
              >
                <Send className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/chiasekhoahocykhoa"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#1877F2] hover:bg-[#1877F2]/20 transition-colors"
                title="Fanpage Facebook"
              >
                <HeartHandshake className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* 8 Chuyên Ngành CĐHA */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2">
              <span className="w-1 h-3.5 bg-blue-500 rounded-full" />
              8 CHUYÊN NGÀNH CĐHA
            </h4>
            <div className="grid grid-cols-2 gap-x-2 gap-y-2 text-xs">
              <Link href="/?cat=than-kinh" className="hover:text-white transition-colors">• Thần kinh</Link>
              <Link href="/?cat=dau-mat-co" className="hover:text-white transition-colors">• Đầu mặt cổ</Link>
              <Link href="/?cat=tim-mach-long-nguc" className="hover:text-white transition-colors">• Tim mạch & Lồng ngực</Link>
              <Link href="/?cat=bung-chau" className="hover:text-white transition-colors">• Bụng - chậu</Link>
              <Link href="/?cat=co-xuong-khop" className="hover:text-white transition-colors">• Cơ xương khớp</Link>
              <Link href="/?cat=nhi-khoa" className="hover:text-white transition-colors">• Nhi khoa</Link>
              <Link href="/?cat=san-phu-khoa" className="hover:text-white transition-colors">• Sản phụ khoa</Link>
              <Link href="/?cat=vu" className="hover:text-white transition-colors">• Vú</Link>
            </div>
          </div>

          {/* Thành Viên & Tài Nguyên */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2">
              <span className="w-1 h-3.5 bg-amber-500 rounded-full" />
              Gói Thành Viên &amp; Hỗ Trợ
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/dang-ky-thanh-vien" className="hover:text-amber-400 transition-colors font-bold flex items-center gap-1.5 text-amber-300">
                  <Crown className="w-3.5 h-3.5" />
                  <span>Các gói thành viên (Bảng giá)</span>
                </Link>
              </li>
              <li>
                <Link href="/tai-khoan" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" />
                  <span>Tài khoản thành viên (Gmail)</span>
                </Link>
              </li>
              <li>
                <Link href="/danh-muc" className="hover:text-white transition-colors font-medium">
                  📚 Thư viện Ebook Y Khoa
                </Link>
              </li>
              <li>
                <Link href="/yeu-cau-sach" className="hover:text-white transition-colors">
                  ✍️ Yêu cầu bài giảng & tài liệu
                </Link>
              </li>
              <li>
                <Link href="/huong-dan-tai-sach" className="hover:text-white transition-colors">
                  📖 Hướng dẫn đọc sách & cài đặt App
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800 bg-[#080d1a] py-4 px-4 sm:px-6 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p>
            © 2026 <strong className="text-slate-300">CĐHA | CẬP NHẬT</strong> – Nền tảng video bài giảng &amp; tài liệu chẩn đoán hình ảnh chuyên sâu.
          </p>
          <div className="flex items-center gap-1.5 text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
            <span>Nội dung phục vụ mục đích đào tạo &amp; nghiên cứu y học</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
