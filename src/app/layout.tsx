import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ErrorSuppressor from "./ErrorSuppressor";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mountain Quote Generator",
  description: "Get a fresh motivational quote with a scenic mountain backdrop each time",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} h-full antialiased`}>
        <ErrorSuppressor />
        {children}
      </body>
    </html>
  );
}
