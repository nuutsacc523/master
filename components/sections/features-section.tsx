'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Zap, Smartphone, CreditCard, Gift, ExternalLink } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Fast trading',
    description: 'Jupiter/Raydium aggregation',
  },
  {
    icon: Smartphone,
    title: 'Mobile-first UX',
    description: 'Face ID / Touch ID',
  },
  {
    icon: CreditCard,
    title: 'Apple Pay & Google Pay',
    description: 'Easy top-ups',
  },
  {
    icon: Gift,
    title: 'Early access rewards',
    description: 'Exclusive perks',
  },
];

const tokenomicsData = [
  {
    wallet: 'bonkiZuzyvdHqx2wJzMgHTBWsLpDb8YejrEQUWj13L4',
    purpose: 'User Growth Fund – Used to onboard new mobile users via airdrops, promo codes, and referral bonuses. Distributed directly through BonkMobile.'
  },
  {
    wallet: 'Bonkgbfg65MH9dmayNZ8BFNYVG7wiGyaet2CH8BTWCxa',
    purpose: 'Marketing & Partnerships – Influencer campaigns, meme contests, Solana/BONK collaborations. Multi-sig controlled.'
  },
  {
    wallet: 'Bonko4CzY4kVBHoHYYN4khvgTfNq4U6An3XrqfnLmNFY',
    purpose: 'Ecosystem Growth – Funding new BonkMobile features, dev grants, community events.'
  },
  {
    wallet: 'BonKN6nzQsgVVK49PeDqyFjXbVwDFHvrKJJnHR52mzUA',
    purpose: 'Rewards & Incentives – Early access perks, user referrals, staking rewards for mBonk holders.'
  },
  {
    wallet: '43DbAvKxhXh1oSxkJSqGosNw3HpBnmsWiak6tB5wpecN',
    purpose: 'CEX Liquidity – Market-making on Backpack Exchange to support price stability and ease of access.',
    label: 'Backpack Exchange'
  }
];

export function FeaturesSection() {
  const scrollToWaitlist = () => {
    document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="features" className="py-20 relative">
      {/* Background Orb */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-radial-orange animate-float opacity-20 pointer-events-none"></div>
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-space-grotesk font-bold text-3xl sm:text-4xl mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            What is mBonk?
          </h2>
          
          <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">
            mBonk is the mobile companion token powering experiences inside bonkmobile.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="bg-glass border-glow hover:glow-orange-soft transition-all duration-300 group"
            >
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:glow-orange transition-all duration-300">
                  <feature.icon className="text-black" size={24} />
                </div>
                <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tokenomics Section */}
        <div className="mb-12">
          <h3 className="font-space-grotesk font-bold text-2xl sm:text-3xl mb-6 text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            mBonk Tokenomics
          </h3>
          
          <div className="space-y-4">
            {tokenomicsData.map((item, index) => (
              <Card key={index} className="bg-glass border-glow hover:glow-orange-soft transition-all duration-300">
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <a
                      href={`https://solscan.io/account/${item.wallet}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-sm bg-gray-800/50 hover:bg-orange-400/10 border border-gray-700 hover:border-orange-400 rounded-lg px-3 py-2 text-gray-300 hover:text-orange-400 transition-all duration-300 flex items-center gap-2 group w-fit cursor-pointer"
                    >
                      <span className="truncate max-w-[300px] sm:max-w-none">
                        {item.wallet}
                      </span>
                      {item.label && (
                        <span className="text-xs bg-orange-400/20 text-orange-400 px-2 py-1 rounded-full">
                          {item.label}
                        </span>
                      )}
                      <ExternalLink size={14} className="opacity-60 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                    </a>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.purpose}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="text-center space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
          <Button
            onClick={scrollToWaitlist}
            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 transition-all duration-300 glow-orange-soft hover:glow-orange"
          >
            Join Waitlist
          </Button>
          
          <Button
            asChild
            variant="outline"
            className="border-orange-400/30 hover:border-orange-400 hover:bg-orange-400/10 transition-all duration-300"
          >
            <a href="/docs">Read Docs</a>
          </Button>
        </div>
      </div>
    </section>
  );
}