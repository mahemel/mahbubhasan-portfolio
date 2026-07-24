import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css?ver=3";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Mahbub Hasan | Senior Front End Developer",
  description: 'Senior Front End Developer with 13+ years of experience',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
