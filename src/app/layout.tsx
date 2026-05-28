import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { AppWrapper } from "@/components/layout/AppWrapper";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alex Thorne | Full-Stack Developer & AI Engineer",
  description: "Explore the futuristic cinematic portfolio of Alex Thorne, specializing in next-generation neural networks, advanced full-stack architectures, interactive 3D WebGL interfaces, and high-performance engineering.",
  keywords: [
    "Full-Stack Developer",
    "AI Engineer",
    "Machine Learning",
    "React Developer",
    "Next.js Developer",
    "Three.js",
    "GSAP Animations",
    "Creative Developer Portfolio",
    "Cyberpunk UI",
    "Futuristic Web Design"
  ],
  authors: [{ name: "Alex Thorne" }],
  creator: "Alex Thorne",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://alexthorne.dev",
    title: "Alex Thorne | Full-Stack Developer & AI Engineer",
    description: "Futuristic interactive portfolio highlighting state-of-the-art AI systems and creative React components.",
    siteName: "Alex Thorne Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Thorne | Full-Stack Developer & AI Engineer",
    description: "Futuristic interactive portfolio highlighting state-of-the-art AI systems and creative React components.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-zinc-950 text-zinc-100 selection:bg-neon-cyan/30 selection:text-white">
        <AppWrapper>{children}</AppWrapper>
      </body>
    </html>
  );
}
