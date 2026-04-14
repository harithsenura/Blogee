import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ArticlesSection from '@/components/ArticlesSection';
import Footer from '@/components/Footer';

export default function Home({ searchParams }) {
  const category = searchParams?.category || null;

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ArticlesSection initialCategory={category} />
      </main>
      <Footer />
    </>
  );
}
