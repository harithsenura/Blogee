'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Search, Menu, X, Activity } from 'lucide-react';
import { blogPosts, categories } from '@/lib/data';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const searchRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const results = blogPosts.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
      );
      setSearchResults(results.slice(0, 4));
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') { setSearchOpen(false); setSearchQuery(''); }
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); setSearchOpen(true); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  const navLinks = [
    { label: 'AI & ML', href: '/?category=AI+%26+Machine+Learning' },
    { label: 'Web Dev', href: '/?category=Web+Development' },
    { label: 'Security', href: '/?category=Cybersecurity' },
    { label: 'Cloud', href: '/?category=Cloud+%26+DevOps' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
          ? 'bg-void/90 backdrop-blur-xl border-b border-white/[0.06]'
          : 'bg-transparent'
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group transition-opacity duration-200">
              <div className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/[0.03] border border-white/10 group-hover:border-electric/50 transition-all duration-300">
                <Activity className="w-5 h-5 text-electric" strokeWidth={2.5} />
              </div>
              <span className="font-display font-bold text-xl tracking-tighter text-white uppercase flex items-center">
                Blogee<span className="text-electric ml-0.5"></span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-white/60 hover:text-white hover:bg-white/[0.06] transition-all duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg glass-card text-white/50 hover:text-white text-sm transition-all duration-200"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
                <span className="hidden sm:inline text-xs">⌘K</span>
              </button>

              <Link
                href="/write"
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-electric hover:bg-electric-light text-white text-sm font-semibold transition-all duration-200 shadow-lg shadow-electric/25 hover:shadow-electric/40"
              >
                Write
              </Link>

              <button
                className="md:hidden p-2 rounded-lg glass-card text-white/60 hover:text-white"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-void/95 backdrop-blur-xl border-t border-white/[0.06] px-4 py-4 space-y-1">
            {navLinks.map(link => (
              <Link
                key={link.label}
                href={link.href}
                className="block px-4 py-3 rounded-lg text-white/70 hover:text-white hover:bg-white/[0.06] transition-all"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/write"
              className="block mt-2 px-4 py-3 rounded-lg bg-electric text-white text-center font-semibold"
              onClick={() => setMobileOpen(false)}
            >
              Write a Post
            </Link>
          </div>
        )}
      </nav>

      {/* Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4"
          onClick={(e) => { if (e.target === e.currentTarget) { setSearchOpen(false); setSearchQuery(''); } }}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
          <div className="relative w-full max-w-2xl glass-card rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
            <div className="flex items-center gap-3 p-4 border-b border-white/[0.06]">
              <Search className="w-5 h-5 text-white/40 flex-shrink-0" />
              <input
                ref={searchRef}
                type="text"
                placeholder="Search articles, topics, tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent text-white placeholder-white/30 outline-none text-base"
              />
              <button
                onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                className="text-white/30 hover:text-white transition-colors text-xs px-2 py-1 rounded border border-white/10"
              >
                ESC
              </button>
            </div>

            {searchResults.length > 0 && (
              <div className="py-2 max-h-96 overflow-y-auto">
                {searchResults.map(result => (
                  <Link
                    key={result.id}
                    href={`/blog/${result.slug}`}
                    className="flex items-start gap-3 px-4 py-3 hover:bg-white/[0.04] transition-colors group"
                    onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white group-hover:text-electric-light transition-colors line-clamp-1">{result.title}</p>
                      <p className="text-xs text-white/40 mt-0.5">{result.category} · {result.readTime} min read</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {searchQuery.length > 1 && searchResults.length === 0 && (
              <div className="px-4 py-8 text-center text-white/30 text-sm">
                No results found for "{searchQuery}"
              </div>
            )}

            {searchQuery.length === 0 && (
              <div className="px-4 py-4">
                <p className="text-xs text-white/30 mb-3 uppercase tracking-wider font-semibold">Popular Topics</p>
                <div className="flex flex-wrap gap-2">
                  {['AI', 'React', 'Kubernetes', 'Security', 'Flutter', 'Open Source'].map(tag => (
                    <button
                      key={tag}
                      onClick={() => setSearchQuery(tag)}
                      className="px-3 py-1.5 rounded-lg glass-card text-xs text-white/60 hover:text-white hover:border-electric/40 transition-all"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
