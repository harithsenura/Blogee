import Link from 'next/link';
import { Activity, Github, Twitter, Rss } from 'lucide-react';

const footerLinks = {
  Topics: [
    { label: 'AI & Machine Learning', href: '/?category=AI+%26+Machine+Learning' },
    { label: 'Web Development', href: '/?category=Web+Development' },
    { label: 'Cybersecurity', href: '/?category=Cybersecurity' },
    { label: 'Cloud & DevOps', href: '/?category=Cloud+%26+DevOps' },
  ],
  Platform: [
    { label: 'All Articles', href: '/#articles' },
    { label: 'Featured', href: '/?featured=true' },
    { label: 'Write for Us', href: '/write' },
    { label: 'Newsletter', href: '/newsletter' },
  ],
  Company: [
    { label: 'About Blogee', href: '/about' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Contact', href: '/contact' },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] pt-16 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 group transition-opacity duration-200">
              <div className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/[0.03] border border-white/10 group-hover:border-electric/50 transition-all duration-300">
                <Activity className="w-5 h-5 text-electric" strokeWidth={2.5} />
              </div>
              <span className="font-display font-bold text-xl tracking-tighter text-white uppercase flex items-center">
                Blogee<span className="text-electric ml-0.5"></span>
              </span>
            </Link>
            <p className="text-sm text-white/35 leading-relaxed max-w-xs mb-6">
              Deep dives and sharp analysis on the technologies shaping tomorrow. Built by developers, for developers.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
                { icon: Github, href: 'https://github.com', label: 'GitHub' },
                { icon: Rss, href: '/feed.xml', label: 'RSS' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2.5 rounded-xl glass-card border border-white/[0.06] text-white/40 hover:text-white hover:border-electric/30 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-4">{group}</h4>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/50 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter strip */}
        <div className="glass-card rounded-2xl border border-electric/15 p-6 sm:p-8 mb-12 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div>
            <h3 className="font-display font-bold text-lg mb-1">Stay ahead of the curve</h3>
            <p className="text-sm text-white/40">Weekly digest of the best tech articles, delivered to your inbox.</p>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 sm:w-64 bg-white/[0.04] border border-white/[0.08] focus:border-electric/50 rounded-xl px-4 py-2.5 text-white placeholder-white/20 text-sm outline-none transition-colors"
            />
            <button className="px-5 py-2.5 rounded-xl bg-electric hover:bg-electric-light text-white text-sm font-semibold transition-all duration-200 whitespace-nowrap shadow-lg shadow-electric/25 hover:shadow-electric/40">
              Subscribe
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-white/[0.04]">
          <p className="text-xs text-white/25">
            © {new Date().getFullYear()} Blogee. Built with Next.js & GSAP.
          </p>
          <p className="text-xs text-white/20">
            Made with ♥ for the tech community
          </p>
        </div>
      </div>
    </footer>
  );
}
