import { ArrowRight, Play, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-united.jpg';

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-red-900/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Welcome to
            <span className="block text-gradient text-6xl md:text-8xl">
              The United Zone
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
            Your ultimate destination for Manchester United news, transfers, fixtures, and community discussions. 
            Join thousands of passionate Red Devils fans!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button className="btn-hero group">
              Latest Transfer News
              <TrendingUp className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" className="btn-hero-outline group">
              <Play className="mr-2 w-5 h-5" />
              Watch Highlights
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="animate-bounce-in bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20">
              <div className="text-3xl md:text-4xl font-bold text-white">23M+</div>
              <div className="text-gray-300 text-sm">Global Fans</div>
            </div>
            <div className="animate-bounce-in bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20" style={{ animationDelay: '0.1s' }}>
              <div className="text-3xl md:text-4xl font-bold text-white">20</div>
              <div className="text-gray-300 text-sm">Premier League Titles</div>
            </div>
            <div className="animate-bounce-in bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20" style={{ animationDelay: '0.2s' }}>
              <div className="text-3xl md:text-4xl font-bold text-white">3</div>
              <div className="text-gray-300 text-sm">Champions League</div>
            </div>
            <div className="animate-bounce-in bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20" style={{ animationDelay: '0.3s' }}>
              <div className="text-3xl md:text-4xl font-bold text-white">13</div>
              <div className="text-gray-300 text-sm">FA Cups</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;