'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, TrendingUp, Clock, Zap } from 'lucide-react';
import { blogPosts, formatDate, categoryColors } from '@/lib/data';

export default function HeroSection() {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const featuredRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    let ctx;
    const loadGSAP = async () => {
      const { gsap } = await import('gsap');

      ctx = gsap.context(() => {
        // Title animation — split by words
        const title = titleRef.current;
        if (title) {
          const words = title.textContent.split(' ');
          title.innerHTML = words.map(w => `<span class="inline-block overflow-hidden"><span class="hero-word inline-block">${w}</span></span>`).join(' ');
          gsap.fromTo('.hero-word', 
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 1, stagger: 0.07, ease: 'power4.out', delay: 0.2 }
          );
        }

        // Subtitle fade in
        gsap.fromTo(subtitleRef.current, 
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.7 }
        );

        // Featured card slide in
        gsap.fromTo(featuredRef.current,
          { opacity: 0, x: 60 },
          { opacity: 1, x: 0, duration: 1, ease: 'power3.out', delay: 0.5 }
        );

        // Stats counter animation
        gsap.fromTo(statsRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', delay: 1.1 }
        );
      }, heroRef);
    };

    loadGSAP();
    return () => ctx?.revert();
  }, []);

  const featured = blogPosts[0];
  const colors = categoryColors[featured.category] || { bg: 'bg-electric/20', text: 'text-electric-light', border: 'border-electric/30' };

  return (
    <section ref={heroRef} className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-16">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="blob absolute top-1/4 -left-32 w-96 h-96 bg-electric/15 rounded-full blur-3xl" />
        <div className="blob blob-delay-2 absolute bottom-1/4 -right-32 w-80 h-80 bg-flame/12 rounded-full blur-3xl" />
        <div className="blob blob-delay-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-neon/5 rounded-full blur-3xl" />
      </div>

      {/* Grid background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-100 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Hero text */}
          <div>
            {/* Live badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card border border-neon/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-neon animate-pulse" />
              <span className="text-xs font-medium text-neon/80 tracking-wide uppercase">Latest in Tech</span>
            </div>

            <h1
              ref={titleRef}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-6"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Where Technology Meets Tomorrow
            </h1>

            <p ref={subtitleRef} className="text-lg text-white/50 leading-relaxed max-w-lg mb-8">
              Deep dives, sharp analysis, and fresh perspectives on AI, web development, 
              security, and the technologies reshaping our world.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3 mb-12">
              <Link
                href="#articles"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-electric hover:bg-electric-light text-white font-semibold text-sm transition-all duration-300 shadow-lg shadow-electric/30 hover:shadow-electric/50 hover:-translate-y-0.5"
              >
                Explore Articles
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/?category=AI+%26+Machine+Learning"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-card border border-white/10 hover:border-electric/40 text-white/70 hover:text-white font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5"
              >
                <Zap className="w-4 h-4 text-electric" />
                AI & ML
              </Link>
            </div>

            {/* Stats */}
            <div ref={statsRef} className="grid grid-cols-3 gap-4">
              {[
                { label: 'Articles', value: '120+', icon: TrendingUp },
                { label: 'Readers', value: '24K+', icon: null },
                { label: 'Contributors', value: '18', icon: null },
              ].map(({ label, value }) => (
                <div key={label} className="glass-card rounded-xl p-4 border border-white/[0.06]">
                  <p className="font-display font-bold text-2xl text-white mb-0.5">{value}</p>
                  <p className="text-xs text-white/40 uppercase tracking-wider">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Featured post card */}
          <div ref={featuredRef} className="relative">
            {/* Floating decorative elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 border border-electric/20 rounded-2xl rotate-12 pointer-events-none" />
            <div className="absolute -bottom-4 -left-4 w-16 h-16 border border-flame/20 rounded-xl -rotate-6 pointer-events-none" />

            <Link href={`/blog/${featured.slug}`} className="group block">
              <div className="relative rounded-2xl overflow-hidden gradient-border glass-card">
                {/* Image */}
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  <img
                    src={featured.images[0]}
                    alt={featured.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-transparent" />

                  {/* Featured badge */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-electric text-white text-xs font-bold shadow-lg shadow-electric/30">
                      <Zap className="w-3 h-3" fill="currentColor" />
                      Featured
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <span className={`inline-block px-2.5 py-1 rounded-lg text-xs font-medium ${colors.bg} ${colors.text} border ${colors.border} mb-3`}>
                    {featured.category}
                  </span>

                  <h2 className="font-display font-bold text-xl leading-snug text-white group-hover:text-electric-light transition-colors mb-3 line-clamp-2">
                    {featured.title}
                  </h2>

                  <p className="text-sm text-white/50 line-clamp-2 mb-4">{featured.excerpt}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img
                        src={featured.author.avatar}
                        alt={featured.author.name}
                        className="w-7 h-7 rounded-full object-cover border border-white/10"
                      />
                      <div>
                        <p className="text-xs font-medium text-white/80">{featured.author.name}</p>
                        <p className="text-xs text-white/40">{formatDate(featured.publishedAt)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-white/40">
                      <Clock className="w-3.5 h-3.5" />
                      {featured.readTime} min read
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <div className="w-px h-8 bg-gradient-to-b from-electric/50 to-transparent" />
        <span className="text-xs text-white/20 tracking-widest uppercase">Scroll</span>
      </div>
    </section>
  );
}
