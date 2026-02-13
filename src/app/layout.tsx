import { type Metadata } from "next";
import { Inter, Be_Vietnam_Pro, Noto_Sans, Spline_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/shared/utils/cn";
import { ReduxProvider } from "@/lib/redux/provider";
import { Sidebar } from "@/shared/components/layout/Sidebar";
import { BottomNav } from "@/shared/components/layout/BottomNav";

const beVietnam = Be_Vietnam_Pro({ 
  subsets: ["latin"], 
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-be-vietnam"
});

const notoSans = Noto_Sans({ 
  subsets: ["latin"], 
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-noto-sans"
});

const splineSans = Spline_Sans({ 
  subsets: ["latin"], 
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-spline-sans"
});

export const metadata: Metadata = {
  title: "EventFlow | Discover The Best Local Events",
  description: "Join the most exciting events in your city. Ticketing, networking, and social discovery in one app.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" />
      </head>
      <body className={cn(
        beVietnam.variable, 
        notoSans.variable, 
        splineSans.variable, 
        "font-display antialiased bg-background-light dark:bg-[#0a0510] text-gray-900 dark:text-white"
      )}>
        <ReduxProvider>
          <div className="flex h-screen overflow-hidden bg-background-light dark:bg-[#0a0510]">
            {/* Desktop Sidebar */}
            <Sidebar />

            <div className="flex-1 flex flex-col min-w-0 relative h-full">
              {/* Main Content Area */}
              <main className="flex-1 w-full overflow-y-auto no-scrollbar">
                <div className="max-w-7xl mx-auto px-4 lg:px-8 pb-32 lg:pb-12">
                  {children}
                </div>
              </main>

              {/* Mobile Bottom Nav */}
              <div className="lg:hidden absolute bottom-0 left-0 right-0 z-50">
                <BottomNav />
              </div>
            </div>
          </div>
        </ReduxProvider>
      </body>
    </html>
  );
}
