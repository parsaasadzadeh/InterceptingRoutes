import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Intercepting Routes"
};

export default function RootLayout({ children,modal}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
     <div className="relative min-h-screen overflow-hidden">
  
        <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="blob bg-gradient-1"></div>
        <div className="blob bg-gradient-2"></div>
        <div className="blob bg-gradient-3"></div>
        </div>
        {children}
        {modal}
      </div>
      </body>
    </html>
  );
}
