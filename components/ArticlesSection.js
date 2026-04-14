'use client';

import { useEffect, useRef, useState } from 'react';
import BlogCard from './BlogCard';
import { blogPosts, categories } from '@/lib/data';
import { Filter, LayoutGrid, List } from 'lucide-react';

export default function ArticlesSection({ initialCategory }) {
  const sectionRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState(initialCategory || 'All');
  const [view, setView] = useState('grid');
  const [visible, setVisible] = useState(6);

  const filtered = activeCategory === 'All'
    ? blogPosts
    : blogPosts.filter(p => p.category === activeCategory);

  const displayed = filtered.slice(0, visible);

  useEffect(() => {
    let ctx;
    const loadGSAP = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        // Section title
        gsap.fromTo('.articles-title',
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: '.articles-title', start: 'top 85%' }
          }
        );

        // Cards stagger
        gsap.fromTo('.blog-card',
          { opacity: 0, y: 60 },
          {
            opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
            scrollTrigger: { trigger: '.cards-grid', start: 'top 80%' }
          }
        );
      }, sectionRef);
    };

    loadGSAP();
    return () => ctx?.revert();
  }, [activeCategory]);

  const allCategories = ['All', ...categories];

  return (
    <section ref={sectionRef} id="articles" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="articles-title flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs text-electric/70 uppercase tracking-widest font-semibold mb-2 block">Latest Stories</span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold">
              All Articles<span className="gradient-text"></span>
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setView('grid')}
              className={`p-2.5 rounded-xl transition-all ${view === 'grid' ? 'bg-electric text-white' : 'glass-card text-white/40 hover:text-white'}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setView('list')}
              className={`p-2.5 rounded-xl transition-all ${view === 'list' ? 'bg-electric text-white' : 'glass-card text-white/40 hover:text-white'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Category filters */}
        <div className="articles-title flex flex-wrap gap-2 mb-10">
          {allCategories.map(cat => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setVisible(6); }}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${activeCategory === cat
                  ? 'bg-electric text-white shadow-lg shadow-electric/30'
                  : 'glass-card text-white/50 hover:text-white hover:border-electric/30 border border-white/[0.06]'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results count */}
        <p className="text-sm text-white/30 mb-6">
          Showing <span className="text-white/60 font-medium">{displayed.length}</span> of{' '}
          <span className="text-white/60 font-medium">{filtered.length}</span> articles
          {activeCategory !== 'All' && (
            <> in <span className="text-electric-light font-medium">{activeCategory}</span></>
          )}
        </p>

        {/* Grid */}
        {displayed.length > 0 ? (
          <>
            <div className={`cards-grid ${view === 'grid'
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                : 'flex flex-col gap-4'
              }`}>
              {displayed.map((post, i) => (
                view === 'grid' ? (
                  <BlogCard key={post.id} post={post} index={i} />
                ) : (
                  <ListCard key={post.id} post={post} />
                )
              ))}
            </div>

            {/* Load more */}
            {visible < filtered.length && (
              <div className="text-center mt-12">
                <button
                  onClick={() => setVisible(v => v + 6)}
                  className="px-8 py-3.5 rounded-xl glass-card border border-electric/20 hover:border-electric/50 text-white/60 hover:text-white font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-electric/10"
                >
                  Load More Articles
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-20">
            <p className="text-white/30 text-lg">No articles in this category yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}

function ListCard({ post }) {
  const colors = {
    'AI & Machine Learning': 'text-electric-light',
    'Web Development': 'text-blue-400',
    'Cybersecurity': 'text-red-400',
    'Cloud & DevOps': 'text-cyan-400',
    'Mobile Dev': 'text-green-400',
    'Open Source': 'text-orange-400',
  };

  return (
    <a href={`/blog/${post.slug}`} className="group block">
      <div className="glass-card rounded-xl p-4 sm:p-5 border border-white/[0.06] hover:border-electric/25 transition-all duration-300 flex gap-4 items-start">
        <img
          src={post.images[0]}
          alt={post.title}
          className="w-24 h-20 sm:w-32 sm:h-24 rounded-xl object-cover flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <p className={`text-xs font-semibold mb-1 ${colors[post.category] || 'text-electric-light'}`}>{post.category}</p>
          <h3 className="font-display font-bold text-base text-white/90 group-hover:text-white line-clamp-2 transition-colors mb-1.5">
            {post.title}
          </h3>
          <p className="text-xs text-white/40 line-clamp-1 mb-2">{post.excerpt}</p>
          <div className="flex items-center gap-3 text-xs text-white/30">
            <span>{post.author.name}</span>
            <span>·</span>
            <span>{post.readTime} min read</span>
          </div>
        </div>
      </div>
    </a>
  );
}
