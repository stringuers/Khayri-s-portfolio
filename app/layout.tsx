import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://killaperformance.com"),
  title: {
    default: "KILLA Performance",
    template: "%s | KILLA Performance",
  },
  description:
    "Science-based personal coaching by Khayri Kilani for Hyrox preparation, conditioning, Les Mills formats, and lifestyle transformation.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
