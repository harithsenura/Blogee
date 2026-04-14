import Link from 'next/link';
import { Activity, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <div className="w-16 h-16 rounded-2xl bg-electric/20 border border-electric/30 flex items-center justify-center mb-6">
        <Activity className="w-8 h-8 text-electric" />
      </div>
      <h1 className="font-display text-6xl font-bold mb-3">
        <span className="gradient-text">404</span>
      </h1>
      <p className="text-white/40 text-lg mb-8 max-w-sm">
        This page doesn't exist or may have been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-electric hover:bg-electric-light text-white font-semibold text-sm transition-all duration-200"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Blogee
      </Link>
    </div>
  );
}
