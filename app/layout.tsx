import type { Metadata } from 'next';
import './globals.css';
import './studies.css';
import './seasons.css';
export const metadata: Metadata = {
  metadataBase: new URL('https://anmol-sharma-01.github.io'),
  alternates: { canonical: '/' },
  title: 'Anmol Sharma — Cybersecurity Researcher',
  description:
    'Security researcher based in Ontario, working across AI code security, malware analysis, and threat intelligence. Explore research, projects, and experience.',
  openGraph: {
    title: 'Anmol Sharma — Cybersecurity Researcher',
    description:
      'Case studies in AI code security, digital forensics and privacy.',
    images: [
      {
        url: '/images/social.jpg',
        width: 1200,
        height: 630,
        alt: 'Anmol Sharma · Cybersecurity Researcher',
      },
    ],
  },
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
