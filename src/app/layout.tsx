import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RailEase - Book Train Tickets Effortlessly",
  description: "Experience seamless railway booking across Indian Railways. Fast, reliable, and secure reservations at your fingertips.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
