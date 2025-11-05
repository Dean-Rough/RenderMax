import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RenderMax - AI-Powered Space Rendering",
  description: "Transform your SketchUp designs into photorealistic renders with AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
