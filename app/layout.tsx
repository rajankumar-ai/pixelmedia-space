import './globals.css'
import JsonLd from './components/JsonLd';
import GoogleAnalytics from './components/GoogleAnalytics';
import WhatsAppButton from './components/WhatsAppButton';

export const metadata = {
  title: 'PixelMedia | Premium Full-Stack Development',
  description: 'Elite full-stack application development and data-driven SEO marketing for the UK and Estonia.',
  keywords: 'Full stack developer Estonia, Web development UK, SEO marketing Europe, React developer, Nodejs, PixelMedia',
  
  openGraph: {
    title: 'PixelMedia.space | Premium Full-Stack Developer',
    description: 'Architecting Digital Dominance. High-performance software engineering and SEO.',
    url: 'https://pixelmedia.space',
    siteName: 'PixelMedia',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=630&q=80', 
        width: 1200,
        height: 630,
        alt: 'PixelMedia Premium Developer Workspace',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  
  twitter: {
    card: 'summary_large_image',
    title: 'PixelMedia.space | Premium Full-Stack Developer',
    description: 'Architecting Digital Dominance. High-performance software engineering and SEO.',
    images: ['https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=630&q=80'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-slate-950 text-slate-50 font-sans antialiased">
        <JsonLd />
        <GoogleAnalytics />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  )
}