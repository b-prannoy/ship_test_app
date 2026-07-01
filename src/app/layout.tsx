import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "PORTVIEW — Terminal Operations Platform",
  description: "Enterprise-grade port terminal operations platform with real-time 3D yard visualization, container management, RoRo operations, and break bulk cargo tracking.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#000000" />
      </head>
      <body
        className={`${GeistSans.className} antialiased bg-background text-foreground h-screen overflow-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
