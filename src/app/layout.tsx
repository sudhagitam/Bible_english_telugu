import type { Metadata } from 'next';
import './globals.css';
import SearchModal from '@/components/SearchModal';
import { LanguageProvider } from '@/context/LanguageContext';

export const metadata: Metadata = {
  title: 'Bilingual Bible App',
  description: 'A comprehensive reading and listening experience for the King James Version of the Bible in English and Telugu',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-bible-secondary">
        <LanguageProvider>
          <main className="relative pb-24">
            <SearchModal />
            {children}
          </main>
        </LanguageProvider>
      </body>
    </html>
  );
}
