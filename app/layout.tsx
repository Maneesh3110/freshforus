import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Fresh for Us — Fresh Food for Your Table & Your Neighborhood",
    template: "%s | Fresh for Us",
  },
  description:
    "Fresh for Us unites a for-profit fresh produce market with a community-rooted nonprofit. Fresh food at the table, and fresh food for the neighborhood.",
  keywords: [
    "fresh produce",
    "local farmers",
    "community nonprofit",
    "affordable groceries",
    "youth programs",
    "senior care packs",
    "healthy eating",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased text-brand-gray-dark bg-white">
        {children}
      </body>
    </html>
  );
}
