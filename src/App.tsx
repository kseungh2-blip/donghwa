import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { AuctionTicker } from './components/AuctionTicker';
import { SeasonalShowcase } from './components/SeasonalShowcase';
import { BlogSection } from './components/BlogSection';
import { BrandHeritage } from './components/BrandHeritage';
import { AuctioneerDirectory } from './components/AuctioneerDirectory';
import { ProduceDetailModal } from './components/ProduceDetailModal';
import { ConsignmentForm } from './components/ConsignmentForm';
import { SeasonalQuizModal } from './components/SeasonalQuizModal';
import { SearchModal } from './components/SearchModal';
import { Footer } from './components/Footer';
import { SeasonalProduce, AuctionItem, BlogPost } from './types';
import { BLOG_POSTS } from './data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  // Modals state
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isConsignmentOpen, setIsConsignmentOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedProduce, setSelectedProduce] = useState<SeasonalProduce | null>(null);
  const [consignmentInitialProduce, setConsignmentInitialProduce] = useState('');

  // Handle CTA navigation from hero or footer
  const handleSelectCtaLink = (link: string) => {
    if (link.startsWith('#')) {
      const targetId = link.replace('#', '');
      const elem = document.getElementById(targetId);
      if (elem) {
        elem.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Handle consignment request with initial produce name prefilled
  const handleRequestConsignmentForProduce = (produceName: string) => {
    setConsignmentInitialProduce(produceName);
    setIsConsignmentOpen(true);
  };

  const handleAuctionInquiry = (item: AuctionItem) => {
    setConsignmentInitialProduce(item.name);
    setIsConsignmentOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8F7F2] text-[#1A1918] selection:bg-[#1C3A27] selection:text-[#F8F7F2] font-sans antialiased">
      {/* Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenQuiz={() => setIsQuizOpen(true)}
        onOpenConsignment={() => {
          setConsignmentInitialProduce('');
          setIsConsignmentOpen(true);
        }}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Main Content */}
      <main className="w-full">
        {/* Hero Slider */}
        <HeroSlider onSelectCta={handleSelectCtaLink} />

        {/* Real-time Auction Ticker */}
        <AuctionTicker onSelectInquiry={handleAuctionInquiry} />

        {/* Seasonal Produce Showcase */}
        <SeasonalShowcase onSelectProduce={(produce) => setSelectedProduce(produce)} />

        {/* Donghwa Story Magazine & Blog Section */}
        <BlogSection onSelectProduceInquiry={handleRequestConsignmentForProduce} />

        {/* Brand Heritage & Corporate Overview Sections */}
        <BrandHeritage
          onOpenConsignment={() => {
            setConsignmentInitialProduce('');
            setIsConsignmentOpen(true);
          }}
          onSelectNav={(tab) => {
            setActiveTab(tab);
            if (tab === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
            else {
              const elem = document.getElementById(`${tab}-section`);
              if (elem) elem.scrollIntoView({ behavior: 'smooth' });
            }
          }}
        />

        {/* Donghwa Produce Auctioneers Directory (Official Asset) */}
        <AuctioneerDirectory onOpenConsignmentWithItem={handleRequestConsignmentForProduce} />
      </main>

      {/* Footer */}
      <Footer
        onSelectNav={(tab) => {
          setActiveTab(tab);
          if (tab === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
          else {
            const elem = document.getElementById(`${tab}-section`);
            if (elem) elem.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        onOpenConsignment={() => {
          setConsignmentInitialProduce('');
          setIsConsignmentOpen(true);
        }}
      />

      {/* Modals */}
      <ProduceDetailModal
        produce={selectedProduce}
        onClose={() => setSelectedProduce(null)}
        onRequestInquiry={handleRequestConsignmentForProduce}
      />

      <ConsignmentForm
        isOpen={isConsignmentOpen}
        onClose={() => setIsConsignmentOpen(false)}
        initialProduceName={consignmentInitialProduce}
      />

      <SeasonalQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        onSelectProduceDetail={(produce) => setSelectedProduce(produce)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectPost={(post) => {
          // scroll to blog section if needed
          const blogSec = document.getElementById('blog-section');
          if (blogSec) blogSec.scrollIntoView({ behavior: 'smooth' });
        }}
        onSelectProduce={(produce) => setSelectedProduce(produce)}
      />
    </div>
  );
}
