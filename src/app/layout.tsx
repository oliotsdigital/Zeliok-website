import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { ModalProvider } from "@/context/ModalContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ZELIOK (@zeliok.ai) — AI-First Digital Transformation Partner",
  description:
    "Technology that transforms how businesses operate. We help businesses modernize operations through custom software, AI-powered automation, enterprise technology implementation, and managed IT services.",
  keywords: [
    "Zeliok",
    "AI-First Digital Transformation",
    "Custom Software Development",
    "AI Automation",
    "Enterprise Solutions",
    "IT Consulting",
    "Managed IT Services",
    "Digital Growth",
    "Zelioverse",
    "Services to SaaS",
  ],
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    apple: [{ url: "/favicon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.png",
  },
};

const themeInitScript = `
(function(){
  try {
    var stored = localStorage.getItem("color-scheme");
    var meta = document.querySelector('meta[name="color-scheme"]');
    var root = document.documentElement;
    if (stored === "dark" || stored === "light") {
      if (meta) meta.setAttribute("content", stored);
      root.classList.toggle("dark", stored === "dark");
      root.classList.toggle("light", stored === "light");
    } else {
      if (meta) meta.setAttribute("content", "light dark");
      var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      root.classList.toggle("dark", prefersDark);
      root.classList.toggle("light", !prefersDark);
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`h-full scroll-smooth antialiased ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full selection:bg-[#0095F6] selection:text-white">
        <ThemeProvider>
          <ModalProvider>
            <Navbar />
            <div className="md:pl-[76px] min-h-screen flex flex-col">
              <div className="flex-1">{children}</div>
              <Footer />
            </div>
          </ModalProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
