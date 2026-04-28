import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Coastal Family Health Network — Healthcare for Coastal Maine",
  description:
    "Coastal Family Health Network provides primary care, behavioral health, and family support services to communities across coastal Maine — regardless of insurance, income, or circumstance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
