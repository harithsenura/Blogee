import './globals.css';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'Blogee — Where Technology Meets Tomorrow',
    template: '%s | Blogee',
  },
  description: 'Deep dives into AI, web development, cybersecurity, cloud, and the technologies shaping the future.',
  keywords: ['technology', 'AI', 'web development', 'programming', 'cybersecurity', 'cloud', 'startup'],
  openGraph: {
    type: 'website',
    siteName: 'Blogee',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
