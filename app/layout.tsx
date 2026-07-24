import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KidMind AI | Intelligent Tutor & Homework Assistant for Kids",
  description:
    "KidMind AI is a highly interactive, child-safe learning platform for students aged 6–18. Powered by AI, it functions as a personalized study planner, homework helper, quick quiz engine, and progress tracker.",
  keywords: "EdTech, AI tutor, CBSE learning, homework assistant, kids AI, study planner, child-safe learning, quiz engine"
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col font-sans selection:bg-primary-purple/20 selection:text-primary-purple">
        {children}
      </body>
    </html>
  );
}
