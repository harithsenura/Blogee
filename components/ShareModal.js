'use client';

import { useState } from 'react';
import { X, Link2, Twitter, Linkedin, Facebook, Check } from 'lucide-react';

export default function ShareModal({ post, onClose }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== 'undefined' ? `${window.location.origin}/blog/${post.slug}` : '';
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(post.title);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareLinks = [
    {
      label: 'Twitter / X',
      icon: Twitter,
      color: 'hover:bg-[#1DA1F2]/10 hover:border-[#1DA1F2]/30 hover:text-[#1DA1F2]',
      href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    },
    {
      label: 'LinkedIn',
      icon: Linkedin,
      color: 'hover:bg-[#0A66C2]/10 hover:border-[#0A66C2]/30 hover:text-[#0A66C2]',
      href: `https://linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      label: 'Facebook',
      icon: Facebook,
      color: 'hover:bg-[#1877F2]/10 hover:border-[#1877F2]/30 hover:text-[#1877F2]',
      href: `https://facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
  ];

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center px-4" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative glass-card rounded-2xl border border-white/10 p-6 w-full max-w-sm shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-display font-bold text-lg">Share Article</h3>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/[0.06] text-white/40 hover:text-white transition-all">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* URL copy */}
        <div className="flex gap-2 mb-6">
          <div className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded-xl px-3 py-2.5 text-xs text-white/40 truncate font-mono">
            {url}
          </div>
          <button
            onClick={handleCopy}
            className={`px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-1.5 transition-all duration-300 ${
              copied
                ? 'bg-neon/20 text-neon border border-neon/30'
                : 'bg-electric hover:bg-electric-light text-white'
            }`}
          >
            {copied ? <Check className="w-4 h-4" /> : <Link2 className="w-4 h-4" />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>

        {/* Social share */}
        <p className="text-xs text-white/30 uppercase tracking-wider mb-3">Share on social</p>
        <div className="space-y-2">
          {shareLinks.map(({ label, icon: Icon, color, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl glass-card border border-white/[0.08] text-sm text-white/60 transition-all duration-200 ${color}`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
