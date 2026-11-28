import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "TechStart - Инновационные технологические решения",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={"ru"} className={` h-full antialiased  scroll-smooth`}>
      <body
        className={
          "min-h-full flex flex-col bg-[#0a0a0f] text-white transition-all duration-300"
        }
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
