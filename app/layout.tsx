import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fractional CFO Board — Find Top Fractional CFOs & Finance Leaders",
  description:
    "The dedicated job board for startups and SMBs seeking fractional CFOs. Post a job for $199. Browse vetted finance leaders with 10+ years experience.",
  openGraph: {
    title: "Fractional CFO Board",
    description: "Find top fractional CFOs for your startup or SMB.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={inter.className}>{children}</body>
      </html>
    </ClerkProvider>
  );
}
