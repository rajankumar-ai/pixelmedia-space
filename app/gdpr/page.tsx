import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function GDPRPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 py-16 px-6 max-w-4xl mx-auto">
      {/* Back to Home Button */}
      <Link 
        href="/" 
        className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-blue-400 hover:text-white hover:bg-blue-600 transition-all text-sm font-semibold shadow-md"
      >
        <ArrowLeft size={16} /> Back to Home
      </Link>

      <h1 className="text-4xl font-black text-white mb-6">GDPR Compliance Statement</h1>
      <p className="text-slate-400 mb-4">Last updated: {new Date().getFullYear()}</p>
      
      <div className="space-y-4 text-slate-300 leading-relaxed">
        <p>PixelMedia.space is fully committed to compliance with the General Data Protection Regulation (GDPR) for users located in the European Union and the United Kingdom.</p>
        
        <h2 className="text-2xl font-bold text-white mt-6">Data Collection</h2>
        <p>We only collect personal information (such as your name and email address) when you voluntarily submit it via our contact form or engage with our development consultation services.</p>

        <h2 className="text-2xl font-bold text-white mt-6">Your Rights</h2>
        <p>Under GDPR, you have the right to request access to your stored personal data, ask for corrections, or request complete data deletion from our systems at any time by contacting us directly.</p>
      </div>
    </main>
  );
}