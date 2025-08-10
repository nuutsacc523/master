'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

const tweetData = [
  {
    id: '1945299383919976465',
    image: '/image.png',
    url: 'https://x.com/SolportTom/status/1945299383919976465'
  },
  {
    id: '1947809087829512387',
    image: '/image copy.png',
    url: 'https://x.com/bonk_fun/status/1947809087829512387'
  },
  {
    id: '1945442685298643333',
    image: '/image copy copy.png',
    url: 'https://x.com/metasal_/status/1945442685298643333'
  },
  {
    id: '1947812501531549917',
    image: '/image copy copy copy.png',
    url: 'https://x.com/theunipcs/status/1947812501531549917'
  }
];

interface TweetEmbedProps {
  tweetId: string;
  isVisible: boolean;
}

function TweetEmbed({ tweetId, isVisible }: TweetEmbedProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showFallback, setShowFallback] = useState(true);
  const tweetRef = useRef<HTMLDivElement>(null);
  
  const currentTweet = tweetData.find(tweet => tweet.id === tweetId);

  useEffect(() => {
    if (!isVisible || isLoaded) return;

    const loadTweet = () => {
      if (typeof window !== 'undefined' && (window as any).twttr && tweetRef.current) {
        // Clear previous content
        tweetRef.current.innerHTML = '';
        
        (window as any).twttr.widgets.createTweet(
          tweetId,
          tweetRef.current,
          {
            theme: 'dark',
            width: 400,
            conversation: 'none',
            cards: 'hidden',
            align: 'center',
          }
        ).then(() => {
          setIsLoaded(true);
          setShowFallback(false);
        }).catch(() => {
          // Keep fallback visible if embed fails
          setShowFallback(true);
        });
      }
    };

    // Check if Twitter widgets are loaded
    if ((window as any).twttr) {
      loadTweet();
    } else {
      // Poll for Twitter widgets
      const checkTwitter = setInterval(() => {
        if ((window as any).twttr) {
          clearInterval(checkTwitter);
          loadTweet();
        }
      }, 100);

      setTimeout(() => clearInterval(checkTwitter), 5000);
    }
  }, [tweetId, isVisible, isLoaded]);

  return (
    <div className="tweet-container transition-opacity duration-500 opacity-100">
      <div 
        ref={tweetRef} 
        className={`flex justify-center items-center min-h-[500px] w-full ${showFallback ? 'hidden' : 'block'}`}
      />
      
      {/* Fallback Image */}
      {showFallback && currentTweet && (
        <div className="flex justify-center items-center min-h-[500px] w-full">
          <div className="w-full max-w-md mx-auto">
            <Image
              src={currentTweet.image}
              alt={`Tweet from ${currentTweet.url}`}
              width={400}
              height={500}
              className="w-full h-auto rounded-lg border border-gray-700"
              priority
            />
          </div>
        </div>
      )}
      
      {/* Loading skeleton when neither embed nor fallback is ready */}
      {!isLoaded && !showFallback && !currentTweet && (
        <div className="flex justify-center items-center min-h-[500px] w-full">
          <div className="w-full max-w-md bg-gray-900 rounded-lg p-6 animate-pulse mx-auto">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gray-700 rounded-full"></div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-700 rounded w-24"></div>
                <div className="h-3 bg-gray-700 rounded w-16"></div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-700 rounded"></div>
              <div className="h-4 bg-gray-700 rounded w-5/6"></div>
              <div className="h-4 bg-gray-700 rounded w-3/4"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function TweetSlider() {
  const [currentTweet, setCurrentTweet] = useState(0);
  const { ref: inViewRef, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const nextTweet = useCallback(() => {
    setCurrentTweet((prev) => (prev + 1) % tweetData.length);
  }, []);

  const prevTweet = useCallback(() => {
    setCurrentTweet((prev) => (prev - 1 + tweetData.length) % tweetData.length);
  }, []);

  const goToTweet = useCallback((index: number) => {
    setCurrentTweet(index);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        prevTweet();
      } else if (event.key === 'ArrowRight') {
        nextTweet();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextTweet, prevTweet]);

  useEffect(() => {
    // Auto-advance tweets every 8 seconds
    const interval = setInterval(nextTweet, 8000);
    return () => clearInterval(interval);
  }, [nextTweet]);

  const canScrollLeft = currentTweet > 0;
  const canScrollRight = currentTweet < tweetData.length - 1;

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={inViewRef}>
          <div className="text-center mb-12">
            <h2 className="font-space-grotesk font-bold text-3xl sm:text-4xl mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Latest Signals
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              See what the community is saying about Bonk Mobile.
            </p>
          </div>

          <div className="relative">
            {/* Navigation Buttons */}
            <Button
              onClick={prevTweet}
              disabled={!canScrollLeft}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-black/50 hover:bg-black/70 border border-gray-700 hover:border-orange-400 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 hover:glow-orange-soft"
              variant="ghost"
            >
              <ChevronLeft size={20} />
            </Button>

            <Button
              onClick={nextTweet}
              disabled={!canScrollRight}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-black/50 hover:bg-black/70 border border-gray-700 hover:border-orange-400 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 hover:glow-orange-soft"
              variant="ghost"
            >
              <ChevronRight size={20} />
            </Button>

            {/* Tweet Container */}
            <div className="relative min-h-[500px] flex justify-center items-center">
              <a
                href={tweetData[currentTweet].url}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full max-w-md hover:opacity-90 transition-opacity cursor-pointer"
              >
                <TweetEmbed
                  key={tweetData[currentTweet].id}
                  tweetId={tweetData[currentTweet].id}
                  isVisible={inView}
                />
              </a>
            </div>

            {/* Dot Indicators */}
            <div className="flex justify-center space-x-2 mt-8">
              {tweetData.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToTweet(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTweet
                      ? 'bg-orange-400 glow-orange-soft'
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                  aria-label={`Go to tweet ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}