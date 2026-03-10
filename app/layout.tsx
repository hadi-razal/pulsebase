import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PulseBoard — Employee Wellbeing Intelligence",
  description:
    "The world's first AI-powered employee energy & psychological safety platform. Predict burnout before it happens.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased animated-bg min-h-screen">{children}</body>
    </html>
  );
}
