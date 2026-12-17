import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Locked Out",
  description: "Can you escape this website using only your keyboard?",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
