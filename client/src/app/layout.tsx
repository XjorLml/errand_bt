import type { Metadata } from "next";
import "./globals.css";

// Import a Google Font (you can change this to whatever you prefer)
import { Inter } from "next/font/google";

// Import your Navbar
import Navbar from "@/components/Navbar";

// Configure the font
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Budget Tracker",
  description: "Track your expenses and manage your budget easily.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
