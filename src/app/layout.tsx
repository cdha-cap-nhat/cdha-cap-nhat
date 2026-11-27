import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AuthProvider } from "@/context/AuthContext";
import AuthModal from "@/components/auth/AuthModal";

export const metadata: Metadata = {
  title: "CĐHA | CẬP NHẬT – CĐHA Cập nhật qua các khoá học video bài giảng hàng đầu trên thế giới",
  description: "CĐHA Cập nhật qua các khoá học video bài giảng hàng đầu trên thế giới: Bài giảng X-quang, Siêu âm, CT, MRI, Can thiệp và tài liệu y khoa chuyên sâu.",
  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
  },
  keywords: [
    "khóa học cđha",
    "video bài giảng chẩn đoán hình ảnh",
    "chẩn đoán hình ảnh",
    "ebook y khoa",
    "sách y học",
    "siêu âm",
    "ct scanner",
    "mri",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className="light">
      <body className="bg-white text-slate-800 min-h-screen flex flex-col antialiased selection:bg-indigo-500 selection:text-white">
        {/* Google Identity Services (GIS) Client SDK */}
        <Script
          src="https://accounts.google.com/gsi/client"
          strategy="afterInteractive"
        />
        <AuthProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <AuthModal />
        </AuthProvider>
      </body>
    </html>
  );
}
