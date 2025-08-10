import { Navigation } from '@/components/navigation';
import { HeroSection } from '@/components/sections/hero-section';
import { TweetSlider } from '@/components/sections/tweet-slider';
import { FeaturesSection } from '@/components/sections/features-section';
import { Footer } from '@/components/footer';
import { Starfield } from '@/components/ui/starfield';

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white relative overflow-x-hidden">
      <Starfield />
      <Navigation />
      <HeroSection />
      <TweetSlider />
      <FeaturesSection />
      <Footer />
    </main>
  );
}