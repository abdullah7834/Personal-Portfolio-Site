import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Abdullah Javaid — Full-Stack Developer & Automation Engineer",
  description:
    "Portfolio of Abdullah Javaid — Full-Stack Developer, Workflow Automation Engineer, and ERP Specialist building Next.js apps, n8n automations, and Frappe/ERPNext systems.",
  keywords: [
    "Abdullah Javaid",
    "Full-Stack Developer",
    "Next.js",
    "n8n",
    "Workflow Automation",
    "Supabase",
    "Hasura",
    "Frappe",
    "ERPNext",
    "Pakistan Developer",
  ],
  authors: [{ name: "Abdullah Javaid" }],
  openGraph: {
    title: "Abdullah Javaid — Full-Stack Developer & Automation Engineer",
    description:
      "Building full-stack web apps and intelligent automation systems with Next.js, Supabase, n8n and Frappe/ERPNext.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
