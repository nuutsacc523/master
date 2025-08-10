'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { ExternalLink, Zap, Smartphone, TrendingUp, Copy, Check } from 'lucide-react';
import { toast } from 'sonner';

export function HeroSection() {
  const [twitterHandle, setTwitterHandle] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [contractCopied, setContractCopied] = useState(false);

  const contractAddress: string = 'CsmrZocqpw1Cnnw99sLn8txU4KhTXXZoNU6xVhnpbonk';
  const displayAddress = contractAddress === 'TBA' ? 'So0n...TBA' : contractAddress;

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!twitterHandle.trim()) {
      toast.error('Please enter your X/Twitter handle');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ handle: twitterHandle }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(data.message || "You're on the list!");
        setTwitterHandle('');
        setIsSubmitted(true);
        
        // Analytics stub - add tracking here
        if (typeof window !== 'undefined' && (window as any).plausible) {
          (window as any).plausible('Waitlist Join');
        }
      } else {
        toast.error(data.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      toast.error('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const copyContractAddress = async () => {
    if (contractAddress === 'TBA') {
      toast.error('Contract address coming soon!');
      return;
    }

    try {
      await navigator.clipboard.writeText(contractAddress);
      setContractCopied(true);
      toast.success('Contract address copied!');
      setTimeout(() => setContractCopied(false), 2000);
    } catch (error) {
      toast.error('Failed to copy address');
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-16">
      {/* Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-radial-orange animate-float opacity-30"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-radial-orange animate-float-delayed opacity-20"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Logo and Title */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="w-16 h-16 rounded-2xl overflow-hidden glow-orange-soft animate-pulse-glow">
              <Image
                src="/paF3eCqL_400x400.png"
                alt="Bonk Logo"
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="font-space-grotesk font-bold text-3xl sm:text-4xl">
              bonkmobile
            </h1>
          </div>
          
          <h2 className="font-space-grotesk font-bold text-4xl sm:text-6xl lg:text-7xl mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Mobile App Coming Soon
          </h2>
          
          <p className="text-xl text-gray-300 mb-2 max-w-2xl mx-auto">
            Get early access to the bonkmobile app and trade memes on the go.
          </p>
          
          <p className="text-sm text-gray-400 mb-8">
            Join thousands of traders already using Bonk.fun
          </p>
        </div>

        {/* Waitlist Card */}
        <Card className="bg-glass border-glow max-w-md mx-auto mb-8 glow-orange-soft">
          <CardContent className="p-6">
            {isSubmitted ? (
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto">
                  <Check className="text-white" size={32} />
                </div>
                <h3 className="font-semibold text-white text-lg">You're on the list!</h3>
                <p className="text-gray-400 text-sm">
                  Thanks for joining the waitlist. We'll notify you when bonkmobile is ready.
                </p>
                <Button
                  onClick={() => setIsSubmitted(false)}
                  variant="outline"
                  className="border-orange-400/30 hover:border-orange-400 hover:bg-orange-400/10 transition-colors"
                >
                  Join Another Account
                </Button>
              </div>
            ) : (
              <form onSubmit={handleWaitlistSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="twitter-handle" className="text-left block text-gray-300">
                    X/Twitter Handle
                  </Label>
                  <Input
                    id="twitter-handle"
                    placeholder="@yourusername"
                    value={twitterHandle}
                    onChange={(e) => setTwitterHandle(e.target.value)}
                    className="bg-black/50 border-gray-700 focus:border-orange-400 transition-colors"
                    disabled={isLoading}
                  />
                </div>
                
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 transition-all duration-300 glow-orange-soft hover:glow-orange"
                  disabled={isLoading}
                >
                  {isLoading ? 'Joining...' : 'Get Early Access'}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>

        {/* Quick Perks */}
        <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-gray-400 mb-8">
          <div className="flex items-center space-x-2">
            <Zap size={16} className="text-orange-400" />
            <span>Early access perks</span>
          </div>
          <div className="flex items-center space-x-2">
            <Smartphone size={16} className="text-orange-400" />
            <span>Mobile-first design</span>
          </div>
          <div className="flex items-center space-x-2">
            <TrendingUp size={16} className="text-orange-400" />
            <span>Fast trading</span>
          </div>
        </div>

        {/* Contract Address Card */}
        <Card className="bg-glass border-glow max-w-md mx-auto mb-8">
          <CardContent className="p-4">
            <Label className="text-sm text-gray-400 mb-2 block">Token Contract (CA)</Label>
            <div className="flex items-center space-x-2">
              <Input
                value={displayAddress}
                readOnly
                className="bg-black/50 border-gray-700 font-mono text-sm flex-1"
              />
              <Button
                size="sm"
                variant="outline"
                onClick={copyContractAddress}
                className="border-orange-400/30 hover:border-orange-400 hover:bg-orange-400/10 transition-colors"
              >
                {contractCopied ? <Check size={16} /> : <Copy size={16} />}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Follow on X */}
        <Button
          asChild
          variant="outline"
          className="border-orange-400/30 hover:border-orange-400 hover:bg-orange-400/10 transition-all duration-300"
        >
          <a
            href="https://x.com/bonkmobile"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2"
          >
            <span>Follow on X</span>
            <ExternalLink size={16} />
          </a>
        </Button>
      </div>
    </section>
  );
}