import type { Metadata } from "next";
import { Space_Grotesk, Share_Tech_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const shareTechMono = Share_Tech_Mono({
  variable: "--font-share-tech-mono",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Ahmed Mohamed Rashed | Mobile Developer & Front-End React Developer",
  description:
    "Futuristic portfolio of Ahmed Mohamed Rashed, a Mobile Developer (Android & Flutter) and Front-End React Developer. Enter the digital universe where clean code meets great user experience.",
  keywords: [
    "Ahmed Mohamed Rashed",
    "Mobile Developer",
    "Flutter Developer",
    "Android Developer",
    "Front End Developer",
    "Futuristic Portfolio",
    "Three.js Portfolio",
    "Creative Tech Universe",
    "React Developer",
    "Next.js Developer",
  ],
  authors: [{ name: "Ahmed Mohamed Rashed" }],
  openGraph: {
    title: "Ahmed Mohamed Rashed | Mobile Developer & Front-End React Developer",
    description: "Futuristic interactive portfolio of a Mobile Developer & Front-End React Developer.",
    type: "website",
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
      className={`${spaceGrotesk.variable} ${shareTechMono.variable} h-full antialiased`}
      style={{ scrollBehavior: "smooth" }}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#050816] text-[#f3f4f6]">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
