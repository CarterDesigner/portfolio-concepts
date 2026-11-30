import type { Metadata } from "next";
import "./globals.css";

import Navbar from "@/components/navbar/page";
import MarqueeBar from "@/components/marquee bar/page";
import Footer from "@/components/footer/page";

export const metadata: Metadata = {
  title: "Prime Roofing - Essex's No.1 Roofing Firm",
  description: "Emergencies, Re-roofing, Chimney work, we got it covered!",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <div className="w-full pt-25 pb-5 border-b border-safety-orange bg-bright-snow-white">
          <MarqueeBar
            speed={50}
            gap="40px"
            className="header-2 lg:header-1"
            >
              <span className="text-navy-blue">Built to Protect</span>
              <span className="text-black">|</span>
              <span className="text-safety-orange">Made to Last</span>
              <span className="text-black">|</span>
            </MarqueeBar>
        </div>
        {children}
        <Footer />
      </body>
    </html>
  );
}
