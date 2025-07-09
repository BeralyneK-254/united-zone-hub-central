import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import TransferNews from '@/components/TransferNews';
import MatchFixtures from '@/components/MatchFixtures';
import SquadSection from '@/components/SquadSection';
import FanBlog from '@/components/FanBlog';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <TransferNews />
      <MatchFixtures />
      <SquadSection />
      <FanBlog />
      <Footer />
    </div>
  );
};

export default Index;
