import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function TermsOfService() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 py-16 px-6 max-w-4xl mx-auto">
      {/* Back to Home Button */}
      <Link 
        href="/" 
        className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-blue-400 hover:text-white hover:bg-blue-600 transition-all text-sm font-semibold shadow-md"
      >
        <ArrowLeft size={16} /> Back to Home
      </Link>

      <h1 className="text-4xl font-black text-white mb-6">Terms of Service</h1>
      <p className="text-slate-400 mb-4">Last updated: {new Date().getFullYear()}</p>
      
      <div className="space-y-4 text-slate-300 leading-relaxed">
        <p>Welcome to PixelMedia.space. These terms and conditions outline the rules and regulations for the use of our website and our full-stack development and digital marketing services.</p>
        
        <h2 className="text-2xl font-bold text-white mt-6">Services & Deliverables</h2>
        <p>We provide custom full-stack software development, UI/UX design, and SEO marketing services. All project scopes, timelines, and deliverables are agreed upon prior to project initiation.</p>

        <h2 className="text-2xl font-bold text-white mt-6">Intellectual Property</h2>
        <p>Upon full and final payment, clients receive complete ownership rights to the custom source code and application assets built specifically for their project.</p>
      </div>
    </main>
  );
}