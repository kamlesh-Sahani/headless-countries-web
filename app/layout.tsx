import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL('https://headless-countries.vercel.app'),
  title: {
    default: "headless-countries | Universal Headless World Data",
    template: "%s | headless-countries",
  },
  description: "Universal, headless utility and data for world countries, currencies, continents, languages, and phone numbers. Build powerful forms and dynamic UIs with zero dependencies.",
  keywords: ["world", "country", "data", "phone", "validation", "currency", "headless", "react", "typescript"],
  authors: [{ name: "Kamlesh Sahani", url: "https://www.linkedin.com/in/kamlesh-sahani" }],
  creator: "Kamlesh Sahani",
  publisher: "Kamlesh Sahani",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "headless-countries",
    description: "Universal, headless utility and data for world countries, currencies, continents, languages, and phone numbers.",
    url: "https://headless-countries.vercel.app",
    siteName: "headless-countries",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "headless-countries",
    description: "Universal, headless utility and data for world countries, currencies, continents, languages, and phone numbers.",
    creator: "@kamlesh",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: 'dark' }}>
      <body className={`${inter.className} min-h-screen pt-16 bg-[#09090b] text-white selection:bg-blue-500/30 selection:text-white`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
