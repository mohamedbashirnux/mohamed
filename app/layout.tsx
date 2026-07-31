import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
});

const jbMono = JetBrains_Mono({
  variable: "--font-jbmono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mohamed-Amiin Bashir — Full Stack Developer",
  description:
    "Full stack developer in Mogadishu, Somalia. I build mobile & web products end-to-end — Flutter apps, React/Next.js frontends, PHP & Node APIs. Discipline > Motivation.",
  keywords: [
    "Mohamed-Amiin Bashir",
    "Full Stack Developer",
    "Flutter",
    "React",
    "Next.js",
    "Mogadishu",
    "Somalia",
  ],
  openGraph: {
    title: "Mohamed-Amiin Bashir — Full Stack Developer",
    description:
      "I build mobile & web products end-to-end. Discipline > Motivation — better than yesterday, every day.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${grotesk.variable} ${jbMono.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
