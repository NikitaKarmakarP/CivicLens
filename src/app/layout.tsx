import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const poppins = Poppins({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-poppins' });

export const metadata: Metadata = {
  title: 'CivicLens | Your Civic Tech Companion',
  description: 'Empowering citizens with seamless access to government schemes, emergency services, and civic tools.',
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
  },
};

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

import { PreferencesProvider } from '@/context/PreferencesContext';
import LowBandwidthToggle from '@/components/LowBandwidthToggle';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="flex flex-col min-h-screen">
        <PreferencesProvider>
          <Navbar />
          <main className="flex-grow" id="main-content">
            {children}
          </main>
          <Footer />
        </PreferencesProvider>
      </body>
    </html>
  );
}
