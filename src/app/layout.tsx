import type { Metadata, Viewport } from "next";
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

export const viewport: Viewport = {
  themeColor: "#05070d",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Anirudh Rishi — Full-Stack Web Developer & SDE Intern Candidate",
  description:
    "Official developer portfolio of Anirudh Rishi, a Computer Science undergraduate at Haldia Institute of Technology. Experienced in React, Next.js, TypeScript, Python, MongoDB, and Google OR-Tools constraint optimization.",
  keywords: [
    "Anirudh Rishi",
    "Full-Stack Developer",
    "Software Development Engineer Intern",
    "Haldia Institute of Technology",
    "Next.js Developer",
    "TypeScript",
    "React",
    "Python",
    "MongoDB",
    "CampusOS AI",
    "Smart India Hackathon",
    "IIT Bhubaneswar Finalist",
    "Developer Portfolio",
  ],
  authors: [{ name: "Anirudh Rishi", url: "https://github.com/AnirudhJha982" }],
  creator: "Anirudh Rishi",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://anirudhrishi.dev",
    siteName: "Anirudh Rishi Portfolio",
    title: "Anirudh Rishi — Full-Stack Developer & SDE Candidate",
    description:
      "Building digital experiences and solving real-world problems. Computer Science Undergraduate at Haldia Institute of Technology.",
    images: [
      {
        url: "https://avatars.githubusercontent.com/u/237312500?v=4",
        width: 460,
        height: 460,
        alt: "Anirudh Rishi — Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anirudh Rishi — Full-Stack Developer & SDE Candidate",
    description:
      "Building digital experiences and solving real-world problems with React, Next.js, Python, and MongoDB.",
    images: ["https://avatars.githubusercontent.com/u/237312500?v=4"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#05070d] text-slate-100 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
