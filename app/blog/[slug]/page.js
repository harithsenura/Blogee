'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Heart, Share2, Clock, ArrowLeft, Bookmark, Tag, ChevronRight } from 'lucide-react';
import { getPostBySlug, formatDate, blogPosts, categoryColors } from '@/lib/data';
import CommentSection from '@/components/CommentSection';
import ShareModal from '@/components/ShareModal';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';


function markdownToHtml(markdown) {
  if (!markdown) return '';
  return markdown
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/```[\w]*\n([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
    .replace(/^\| (.+) \|$/gm, (_, row) => {
      const cells = row.split(' | ').map(c => c.trim());
      return `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
    })
    .replace(/(<tr>[\s\S]*?<\/tr>)\n(<tr>[\s\S]*?<\/tr>)/g, (match) => `<table>${match}</table>`)
    .replace(/^\d+\. (.+)$/gm, '<li>$1</li>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/^(.+)$/gm, (line) => {
      if (line.startsWith('<') || line.trim() === '') return line;
      return line;
    });
}

export default function BlogPost({ params }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 300) + 50);
  const [bookmarked, setBookmarked] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [readProgress, setReadProgress] = useState(0);
  const [activeImage, setActiveImage] = useState(null);
  const contentRef = useRef(null);
  const heroRef = useRef(null);
  const titleRef = useRef(null);

  const colors = categoryColors[post.category] || { bg: 'bg-electric/20', text: 'text-electric-light', border: 'border-electric/30' };

  useEffect(() => {
    const savedLike = localStorage.getItem(`like_post_${post.id}`);
    const savedBookmark = localStorage.getItem(`bookmark_post_${post.id}`);
    const savedCount = localStorage.getItem(`likeCount_post_${post.id}`);
    if (savedLike) setLiked(true);
    if (savedBookmark) setBookmarked(true);
    if (savedCount) setLikeCount(parseInt(savedCount));
  }, [post.id]);

  useEffect(() => {
    const onScroll = () => {
      const el = contentRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight;
      const scrolled = -rect.top + window.innerHeight;
      const progress = Math.min(Math.max(scrolled / total, 0), 1);
      setReadProgress(progress * 100);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    let ctx;
    const loadGSAP = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        // Hero parallax
        gsap.to('.blog-hero-img', {
          yPercent: 30,
          ease: 'none',
          scrollTrigger: {
            trigger: '.blog-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        // Title reveal
        gsap.fromTo('.blog-title-anim',
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.2 }
        );

        // Meta fade
        gsap.fromTo('.blog-meta-anim',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.5 }
        );

        // Content fade in
        gsap.fromTo(contentRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: contentRef.current, start: 'top 85%' }
          }
        );

        // Sidebar scroll
        gsap.fromTo('.sidebar-anim',
          { opacity: 0, x: 30 },
          {
            opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: '.sidebar-anim', start: 'top 85%' }
          }
        );
      });
    };

    loadGSAP();
    return () => ctx?.revert();
  }, []);

  const handleLike = () => {
    const newLiked = !liked;
    const newCount = newLiked ? likeCount + 1 : likeCount - 1;
    setLiked(newLiked);
    setLikeCount(newCount);
    if (newLiked) localStorage.setItem(`like_post_${post.id}`, '1');
    else localStorage.removeItem(`like_post_${post.id}`);
    localStorage.setItem(`likeCount_post_${post.id}`, newCount.toString());
  };

  const handleBookmark = () => {
    const newVal = !bookmarked;
    setBookmarked(newVal);
    if (newVal) localStorage.setItem(`bookmark_post_${post.id}`, '1');
    else localStorage.removeItem(`bookmark_post_${post.id}`);
  };

  const relatedPosts = blogPosts
    .filter(p => p.id !== post.id && (p.category === post.category || p.tags.some(t => post.tags.includes(t))))
    .slice(0, 3);

  const imageGridClass = post.images.length === 1 ? 'grid-1' : post.images.length === 2 ? 'grid-2' : 'grid-3';

  return (
    <>
      {/* Reading progress bar */}
      <div className="reading-progress" style={{ width: `${readProgress}%` }} />

      <Navbar />

      {/* Hero */}
      <section className="blog-hero relative h-[60vh] sm:h-[70vh] overflow-hidden">
        <img
          src={post.images[0]}
          alt={post.title}
          className="blog-hero-img w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/60 to-void/20" />

        {/* Hero content */}
        <div className="absolute inset-0 flex flex-col justify-end pb-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto w-full">
            {/* Breadcrumb */}
            <div className="blog-meta-anim flex items-center gap-2 text-xs text-white/40 mb-4">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-3 h-3" />
              <Link href={`/?category=${encodeURIComponent(post.category)}`} className="hover:text-white transition-colors">{post.category}</Link>
            </div>

            <span className={`blog-meta-anim inline-block px-3 py-1.5 rounded-xl text-xs font-semibold ${colors.bg} ${colors.text} border ${colors.border} mb-4`}>
              {post.category}
            </span>

            <h1 className="blog-title-anim font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white mb-4 max-w-3xl">
              {post.title}
            </h1>

            <div className="blog-meta-anim flex flex-wrap items-center gap-4 text-sm text-white/50">
              <div className="flex items-center gap-2">
                <img src={post.author.avatar} alt={post.author.name} className="w-8 h-8 rounded-full object-cover border border-white/15" />
                <div>
                  <span className="text-white/80 font-medium">{post.author.name}</span>
                  <span className="text-white/35 text-xs block">{post.author.bio}</span>
                </div>
              </div>
              <span className="hidden sm:block w-px h-5 bg-white/15" />
              <span>{formatDate(post.publishedAt)}</span>
              <span className="hidden sm:block w-px h-5 bg-white/15" />
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime} min read
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-[1fr_300px] gap-12">
          {/* Main content */}
          <article>
            {/* Action bar */}
            <div className="flex items-center justify-between mb-10 pb-6 border-b border-white/[0.06]">
              <Link href="/" className="flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors group">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Back to articles
              </Link>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleLike}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl glass-card border text-sm font-medium transition-all duration-300 ${
                    liked
                      ? 'border-red-400/40 text-red-400 bg-red-400/10'
                      : 'border-white/[0.08] text-white/50 hover:border-red-400/30 hover:text-red-400'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${liked ? 'fill-red-400' : ''}`} />
                  <span>{likeCount}</span>
                </button>
                <button
                  onClick={handleBookmark}
                  className={`p-2 rounded-xl glass-card border text-sm transition-all duration-200 ${
                    bookmarked ? 'border-electric/40 text-electric' : 'border-white/[0.08] text-white/40 hover:text-electric hover:border-electric/30'
                  }`}
                  aria-label="Bookmark"
                >
                  <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-electric' : ''}`} />
                </button>
                <button
                  onClick={() => setShowShare(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl glass-card border border-white/[0.08] text-white/50 hover:text-white hover:border-electric/30 text-sm font-medium transition-all duration-200"
                >
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
              </div>
            </div>

            {/* Excerpt */}
            <p className="text-lg text-white/55 leading-relaxed border-l-2 border-electric pl-5 mb-10 italic">
              {post.excerpt}
            </p>

            {/* Blog content */}
            <div ref={contentRef} className="blog-content prose-custom">
              {post.content.split('\n').map((line, i) => {
                if (line.startsWith('## ')) return <h2 key={i}>{line.slice(3)}</h2>;
                if (line.startsWith('### ')) return <h3 key={i}>{line.slice(4)}</h3>;
                if (line.startsWith('**') && line.endsWith('**')) return <p key={i}><strong>{line.slice(2, -2)}</strong></p>;
                if (line.startsWith('- ')) return <li key={i} style={{ marginLeft: '1.5rem', color: '#ABABAB', marginBottom: '0.5rem' }}>{line.slice(2)}</li>;
                if (line.trim() === '') return <br key={i} />;
                if (line.startsWith('```') || line.endsWith('```')) return null;
                if (line.includes('`') && !line.startsWith('#')) {
                  const parts = line.split(/(`[^`]+`)/g);
                  return (
                    <p key={i}>
                      {parts.map((part, j) =>
                        part.startsWith('`') && part.endsWith('`')
                          ? <code key={j}>{part.slice(1, -1)}</code>
                          : <span key={j}>{part}</span>
                      )}
                    </p>
                  );
                }
                if (line.includes('**')) {
                  const parts = line.split(/(\*\*[^*]+\*\*)/g);
                  return (
                    <p key={i}>
                      {parts.map((part, j) =>
                        part.startsWith('**') && part.endsWith('**')
                          ? <strong key={j}>{part.slice(2, -2)}</strong>
                          : <span key={j}>{part}</span>
                      )}
                    </p>
                  );
                }
                return <p key={i}>{line}</p>;
              })}
            </div>

            {/* Image gallery */}
            {post.images.length > 1 && (
              <div className="mt-12">
                <h3 className="font-display font-bold text-lg mb-4 text-white/70">
                  Article Images
                </h3>
                <div className={`blog-image-grid ${imageGridClass}`}>
                  {post.images.map((img, idx) => (
                    <div
                      key={idx}
                      className={`img-${idx} relative rounded-xl overflow-hidden cursor-pointer group`}
                      style={{ minHeight: '200px' }}
                      onClick={() => setActiveImage(img)}
                    >
                      <img
                        src={img}
                        alt={`${post.title} - Image ${idx + 1}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        style={{ minHeight: '200px' }}
                      />
                      <div className="absolute inset-0 bg-void/0 group-hover:bg-void/20 transition-all duration-300 flex items-center justify-center">
                        <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-xs font-medium bg-black/40 px-3 py-1.5 rounded-full">View</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tags */}
            <div className="mt-10 flex flex-wrap gap-2">
              <Tag className="w-4 h-4 text-white/25 mt-0.5" />
              {post.tags.map(tag => (
                <span
                  key={tag}
                  className="tag-badge px-3 py-1.5 rounded-xl text-xs font-medium text-white/40 border border-white/[0.08] transition-all duration-200 cursor-pointer"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Author card */}
            <div className="mt-10 glass-card rounded-2xl border border-white/[0.08] p-6 flex gap-4 items-start">
              <img src={post.author.avatar} alt={post.author.name} className="w-16 h-16 rounded-2xl object-cover border border-white/10" />
              <div>
                <p className="text-xs text-white/30 uppercase tracking-wider mb-1">Written by</p>
                <h4 className="font-display font-bold text-lg text-white mb-1">{post.author.name}</h4>
                <p className="text-sm text-white/45 leading-relaxed">{post.author.bio}</p>
              </div>
            </div>

            {/* Comments */}
            <CommentSection postId={post.id} />
          </article>

          {/* Sidebar */}
          <aside className="sidebar-anim space-y-6">
            {/* Article info */}
            <div className="glass-card rounded-2xl border border-white/[0.08] p-5 sticky top-20">
              <h4 className="text-xs font-semibold text-white/35 uppercase tracking-widest mb-4">Article Info</h4>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-white/30 mb-1">Reading time</p>
                  <p className="text-sm font-semibold text-white">{post.readTime} minutes</p>
                </div>
                <div>
                  <p className="text-xs text-white/30 mb-1">Published</p>
                  <p className="text-sm font-semibold text-white">{formatDate(post.publishedAt)}</p>
                </div>
                <div>
                  <p className="text-xs text-white/30 mb-1">Category</p>
                  <span className={`inline-block px-2.5 py-1 rounded-lg text-xs font-semibold ${colors.bg} ${colors.text} border ${colors.border}`}>
                    {post.category}
                  </span>
                </div>
                <div>
                  <p className="text-xs text-white/30 mb-2">Progress</p>
                  <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-electric to-flame transition-all duration-100 rounded-full"
                      style={{ width: `${readProgress}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-5 border-t border-white/[0.06] flex flex-col gap-2">
                <button
                  onClick={handleLike}
                  className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    liked ? 'bg-red-400/15 text-red-400 border border-red-400/30' : 'glass-card border border-white/[0.08] text-white/50 hover:text-red-400 hover:border-red-400/30'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${liked ? 'fill-red-400' : ''}`} />
                  {liked ? 'Liked!' : 'Like Article'}
                </button>
                <button
                  onClick={() => setShowShare(true)}
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold glass-card border border-white/[0.08] text-white/50 hover:text-white hover:border-electric/30 transition-all duration-200"
                >
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
              </div>
            </div>

            {/* Related posts */}
            {relatedPosts.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold text-white/35 uppercase tracking-widest mb-4">Related Articles</h4>
                <div className="space-y-3">
                  {relatedPosts.map(related => (
                    <Link key={related.id} href={`/blog/${related.slug}`} className="group block">
                      <div className="glass-card rounded-xl border border-white/[0.06] hover:border-electric/25 p-4 transition-all duration-300">
                        <div className="relative h-28 rounded-lg overflow-hidden mb-3">
                          <img src={related.images[0]} alt={related.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          <div className="absolute inset-0 bg-void/40" />
                        </div>
                        <p className="text-xs font-semibold text-white/80 group-hover:text-electric-light transition-colors line-clamp-2">{related.title}</p>
                        <p className="text-xs text-white/30 mt-1">{related.readTime} min</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </main>

      <Footer />

      {/* Image lightbox */}
      {activeImage && (
        <div
          className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveImage(null)}
        >
          <img
            src={activeImage}
            alt="Article image"
            className="max-w-full max-h-full object-contain rounded-2xl"
          />
          <button
            onClick={() => setActiveImage(null)}
            className="absolute top-4 right-4 p-2 rounded-xl glass-card border border-white/10 text-white/60 hover:text-white"
          >
            ✕
          </button>
        </div>
      )}

      {/* Share modal */}
      {showShare && <ShareModal post={post} onClose={() => setShowShare(false)} />}
    </>
  );
}
