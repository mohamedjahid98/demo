import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/Providers";
import { weddingConfig } from "@/config/wedding";
import "./globals.css";

export const metadata: Metadata = {
  title: weddingConfig.meta.title,
  description: weddingConfig.meta.description,
  openGraph: {
    title: weddingConfig.meta.title,
    description: weddingConfig.meta.description,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#5C1A1B",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full overflow-hidden bg-maroon-dark font-serif text-cream antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
