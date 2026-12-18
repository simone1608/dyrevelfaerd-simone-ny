import { Inter } from "next/font/google";
import "./globals.scss";
import Header from "../components/Header";
import Footer from "../components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "Foreningen for Dyrevelfærd",
  description: "Vi specialiserer os i dyrevelfærd",
};

export default function RootLayout({ children }) {
  return (
    <html lang="da">
      <body className={inter.variable}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
