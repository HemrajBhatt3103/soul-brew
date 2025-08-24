import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Soul Brew Coffee | Coffee & Brunch Café",
  description: "Soul Brew Coffee - Your urban, artsy destination for premium coffee, delicious brunch, and community vibes. Order online, visit our locations, or shop our exclusive coffee products.",
  keywords: ["Soul Brew Coffee", "coffee shop", "brunch café", "artisan coffee", "breakfast", "lunch", "online store", "coffee beans"],
  authors: [{ name: "Soul Brew Coffee" }],
  openGraph: {
    title: "Soul Brew Coffee | Coffee & Brunch Café",
    description: "Your urban, artsy destination for premium coffee, delicious brunch, and community vibes.",
    url: "https://soulbrewcoffee.com",
    siteName: "Soul Brew Coffee",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Soul Brew Coffee | Coffee & Brunch Café",
    description: "Your urban, artsy destination for premium coffee, delicious brunch, and community vibes.",
  },
  other: {
    "twitter:image": "https://soulbrewcoffee.com/og-image.jpg",
    "og:image": "https://soulbrewcoffee.com/og-image.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        style={{
          margin: 0,
          padding: 0,
          fontFamily: 'var(--font-inter), system-ui, sans-serif',
          backgroundColor: '#FAF5F0',
          color: '#333333',
          minHeight: '100vh'
        }}
      >
        {children}
      </body>
    </html>
  );
}