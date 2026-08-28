import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "@/styles/globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AppShell } from "@/components/shell/app-shell";
import { StoreInitializer } from "@/components/store-initializer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ExamForge — Turn your course materials into an exam-ready practice pack",
  description:
    "ExamForge is an AI-powered exam preparation platform that turns lecture slides, notes, and past papers into targeted practice questions and detailed solutions.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        <StoreInitializer />
        <AppShell>{children}</AppShell>
        <Toaster />
      </body>
    </html>
  );
}