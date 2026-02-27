import type { Metadata } from "next";
import "./globals.css";
import { geistSans, geistMono } from "@/app/fonts";

export const metadata: Metadata = {
  title: {
    default: "Learn Next JS",
    template: "%s | Amdev",
  },
  description: "Project for Next Learning",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <div className="w-dvw overflow-x-hidden">{children}</div>
      </body>
    </html>
  );
}
