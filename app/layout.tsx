import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Menu Allergen Checker — Keep Guests Safe",
  description: "Scan restaurant menu descriptions and flag allergens instantly. Built for restaurant owners and managers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9d38b0a0-b9d9-4db0-bbcf-3524cd10ca8c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
