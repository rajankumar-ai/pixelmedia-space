import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 py-16 px-6 max-w-4xl mx-auto">
      {/* Back to Home Button */}
      <Link 
        href="/" 
        className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-blue-400 hover:text-white hover:bg-blue-600 transition-all text-sm font-semibold shadow-md"
      >
        <ArrowLeft size={16} /> Back to Home
      </Link>

      <h1 className="text-4xl font-black text-white mb-6">Privacy Policy</h1>
      <p className="text-slate-400 mb-4">Last updated: {new Date().getFullYear()}</p>
      
      <div className="space-y-4 text-slate-300 leading-relaxed">
        <p>At PixelMedia.space, accessible from our website, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by PixelMedia.space and how we use it.</p>
        
        <h2 className="text-2xl font-bold text-white mt-6">GDPR Compliance</h2>
        <p>If you are a resident of the European Economic Area (EEA) or UK, you have certain data protection rights. We aim to take reasonable steps to allow you to correct, amend, delete, or limit the use of your Personal Data.</p>
      </div>
    </main>
  );
}