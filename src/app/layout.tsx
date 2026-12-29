import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SpeedX Racing | 3D Racing Prototype",
  description: "A beginner-friendly browser-based 3D racing game prototype."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
