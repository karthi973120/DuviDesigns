import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import ScrollToTop from '@/components/ScrollToTop';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Duvi Designs and Construction | Best Builders in Bagalur, Yelahanka',
  description: 'Leading construction company in Bagalur, Yelahanka, North Bengaluru. We specialize in residential construction, commercial buildings, turnkey projects, interior design, and renovation services.',
  keywords: 'construction company Bagalur, builders in Yelahanka, construction in North Bengaluru, residential construction, commercial construction, turnkey projects, interior design, villa construction, independent house construction',
  openGraph: {
    title: 'Duvi Designs and Construction | Best Builders in Bagalur, Yelahanka',
    description: 'Leading construction company in Bagalur, Yelahanka, North Bengaluru. Quality construction services for residential and commercial projects.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
        <ScrollToTop />
      </body>
    </html>
  );
}
