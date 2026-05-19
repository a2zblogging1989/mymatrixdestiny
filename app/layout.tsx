import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://mymatrixdestiny.com"
  ),
  title: "My Matrix Destiny",

  description:
    "Matrix Destiny calculator, meanings, compatibility insights and guides.",

  icons: {
    icon: "/favicon.ico",
  },

  openGraph: {
    title: "My Matrix Destiny",

    description:
      "Matrix Destiny calculator, meanings, compatibility insights and guides.",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>

        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-XH8D81XEMF"
        />

        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];

            function gtag() {
              dataLayer.push(arguments);
            }

            gtag('js', new Date());

            gtag('config', 'G-XH8D81XEMF');
          `}
        </Script>

        <Script
          async
          crossOrigin="anonymous"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3830147688750152"
        />

        {children}

      </body>
    </html>
  );
}