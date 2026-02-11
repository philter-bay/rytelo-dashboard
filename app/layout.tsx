import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/components/providers/query-provider";

const hankenGrotesk = Hanken_Grotesk({ 
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-hanken",
});

export const metadata: Metadata = {
  title: "Rytelo Intelligence | priseAI",
  description: "AI-powered biotech intelligence platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${hankenGrotesk.variable} font-sans antialiased`}>
        <QueryProvider>
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}
