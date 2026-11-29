import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dheeraj Pusuluri | Engineer • Builder • Leader • Creator",
  description:
    "Portfolio of Dheeraj Pusuluri. Passionate Computer Science undergraduate building intelligent systems, developing impactful software, and transforming ideas into meaningful solutions.",
  keywords: [
    "Dheeraj Pusuluri",
    "Portfolio",
    "Engineer",
    "Builder",
    "Robotics",
    "AI",
    "Software Developer",
    "Computer Science Student",
  ],
  authors: [{ name: "Dheeraj Pusuluri" }],
  creator: "Dheeraj Pusuluri",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://pusuluridheeraj.me",
    title: "Dheeraj Pusuluri | Portfolio",
    description: "Engineer • Builder • Leader • Creator. Discover projects, experience, and accomplishments.",
    siteName: "Dheeraj Pusuluri Portfolio",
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
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="font-sans bg-background-deep text-white antialiased min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
