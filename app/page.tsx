import Navigation from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { LiveStats } from '@/components/LiveStats';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-grow">
        <Hero />
        <LiveStats />
      </main>
      <Footer />
    </div>
  );
}
