import './globals.css';
import { ThemeProvider } from '@/components/ThemeContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Toolmint | Analytical SEO Tools',
  description:
    'Fast, clean, and free SEO utilities for text analysis. Word counter, grammar checker, and more.',
  keywords: 'SEO tools, word counter, character counter, text analysis, Toolmint',
  openGraph: {
    title: 'Toolmint | Analytical SEO Tools',
    description: 'High-performance text analysis with a premium, focused interface.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
