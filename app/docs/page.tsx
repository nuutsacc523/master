import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';

const sections = [
  { id: 'overview', title: 'Overview' },
  { id: 'features', title: 'Key Features' },
  { id: 'architecture', title: 'Architecture' },
  { id: 'user-flow', title: 'User Flow' },
  { id: 'security', title: 'Security' },
];

export default function DocsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navigation />
      
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="lg:grid lg:grid-cols-4 lg:gap-8">
            {/* Sidebar */}
            <div className="hidden lg:block lg:col-span-1">
              <div className="sticky top-24 space-y-4">
                <h3 className="font-space-grotesk font-semibold text-orange-400 mb-4">Contents</h3>
                <nav className="space-y-2">
                  {sections.map((section) => (
                    <Link
                      key={section.id}
                      href={`#${section.id}`}
                      className="block text-gray-400 hover:text-orange-400 transition-colors text-sm py-1"
                    >
                      {section.title}
                    </Link>
                  ))}
                </nav>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              <div className="prose prose-invert prose-orange max-w-none">
                <header className="mb-12">
                  <h1 className="font-space-grotesk font-bold text-4xl sm:text-5xl mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                    bonkmobile – Developer Documentation
                  </h1>
                  <p className="text-xl text-gray-400">Official Mobile App for Bonk.fun</p>
                </header>

                <Card id="overview" className="mb-8 bg-gray-900/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-orange-400 font-space-grotesk text-2xl">Overview</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 text-gray-300">
                    <p>
                      bonkmobile is the official mobile companion to Bonk.fun, built for speed, simplicity, and mobile-first trading. With biometric sign-in and integrated Apple Pay & Google Pay support, users can go from zero to meme coin holder in seconds.
                    </p>
                    
                    <div className="bg-gray-800/50 rounded-lg p-4">
                      <h4 className="font-semibold text-orange-400 mb-3">Core promises from bonkmobile:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start space-x-2">
                          <span className="text-orange-400">🚀</span>
                          <span><strong>Fast trading</strong> — Lightning-fast memecoin swaps via Jupiter or Raydium.</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <span className="text-orange-400">📱</span>
                          <span><strong>Mobile-first design</strong> — Optimized for touch, Face ID, fingerprint unlock, Apple Pay, and Google Pay.</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <span className="text-orange-400">🎁</span>
                          <span><strong>Early access perks</strong> — Special rewards for early users joining before public release.</span>
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                <Card id="features" className="mb-8 bg-gray-900/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-orange-400 font-space-grotesk text-2xl">Key Features</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6 text-gray-300">
                    <div>
                      <h4 className="font-semibold text-white mb-2">Biometric Sign-In via LazorKit</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                        <li>Secure, wallet-free onboarding with Face ID / Touch ID / Fingerprint Unlock.</li>
                        <li>LazorKit generates a programmable Solana wallet instantly — no seed phrase required.</li>
                        <li>Gasless transactions supported via paymaster integration.</li>
                      </ul>
                    </div>

                    <Separator className="bg-gray-700" />

                    <div>
                      <h4 className="font-semibold text-white mb-2">Apple Pay & Google Pay Funding</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                        <li>Fully integrated Apple Pay and Google Pay checkout for purchasing SOL or USDC.</li>
                        <li>Powered by leading fiat on-ramps like MoonPay, Ramp, or Transak.</li>
                        <li>Funds go directly into the LazorKit wallet for immediate trading.</li>
                      </ul>
                    </div>

                    <Separator className="bg-gray-700" />

                    <div>
                      <h4 className="font-semibold text-white mb-2">Instant Memecoin Trading</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                        <li>One-tap buy/sell for trending and curated tokens.</li>
                        <li>Uses Jupiter Aggregator SDK for best route execution.</li>
                        <li>Supports SOL, USDC, and other major Solana-based trading pairs.</li>
                      </ul>
                    </div>

                    <Separator className="bg-gray-700" />

                    <div>
                      <h4 className="font-semibold text-white mb-2">LetsBonk Launchpad Integration</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                        <li>Participate in token launches directly from the app.</li>
                        <li>Built-in whitelist verification and purchase limits.</li>
                        <li>Apple Pay and Google Pay top-up makes launch participation seamless.</li>
                      </ul>
                    </div>

                    <Separator className="bg-gray-700" />

                    <div>
                      <h4 className="font-semibold text-white mb-2">Curated Token Feed</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                        <li>Discover vetted coins from trusted sources (e.g., @SolportTom).</li>
                        <li>Direct "Buy" button for instant swaps.</li>
                        <li>Ability to pre-load funds via Apple Pay or Google Pay for quick entries.</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                <Card id="architecture" className="mb-8 bg-gray-900/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-orange-400 font-space-grotesk text-2xl">Architecture</CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="bg-gray-800/50 rounded-lg p-4">
                        <h5 className="font-semibold text-orange-400 mb-2">Frontend</h5>
                        <p className="text-sm">React Native (Expo or bare workflow)</p>
                      </div>
                      <div className="bg-gray-800/50 rounded-lg p-4">
                        <h5 className="font-semibold text-orange-400 mb-2">Authentication/Wallet</h5>
                        <p className="text-sm">@lazorkit/wallet SDK</p>
                      </div>
                      <div className="bg-gray-800/50 rounded-lg p-4">
                        <h5 className="font-semibold text-orange-400 mb-2">Fiat On-Ramp</h5>
                        <p className="text-sm">MoonPay / Ramp / Transak<br />(Apple Pay + Google Pay enabled)</p>
                      </div>
                      <div className="bg-gray-800/50 rounded-lg p-4">
                        <h5 className="font-semibold text-orange-400 mb-2">DEX</h5>
                        <p className="text-sm">Jupiter Aggregator SDK / Raydium SDK</p>
                      </div>
                      <div className="bg-gray-800/50 rounded-lg p-4">
                        <h5 className="font-semibold text-orange-400 mb-2">Backend</h5>
                        <p className="text-sm">Node.js + Express for metadata, feed curation, and on-ramp webhook handling</p>
                      </div>
                      <div className="bg-gray-800/50 rounded-lg p-4">
                        <h5 className="font-semibold text-orange-400 mb-2">Blockchain</h5>
                        <p className="text-sm">Solana Mainnet-beta</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card id="user-flow" className="mb-8 bg-gray-900/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-orange-400 font-space-grotesk text-2xl">User Flow</CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <div className="space-y-4">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-black font-bold text-sm">1</div>
                        <div>
                          <h5 className="font-semibold text-white mb-1">Sign In</h5>
                          <p className="text-sm">User opens bonkmobile → biometric sign-in via LazorKit.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-black font-bold text-sm">2</div>
                        <div>
                          <h5 className="font-semibold text-white mb-1">Fund Wallet</h5>
                          <p className="text-sm">Choose Apple Pay or Google Pay → fiat on-ramp checkout → SOL/USDC arrives in wallet.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-black font-bold text-sm">3</div>
                        <div>
                          <h5 className="font-semibold text-white mb-1">Trade</h5>
                          <p className="text-sm">Select memecoin → bonkmobile executes Jupiter swap instantly.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-black font-bold text-sm">4</div>
                        <div>
                          <h5 className="font-semibold text-white mb-1">Launchpad</h5>
                          <p className="text-sm">Join a token launch with one tap → programmable wallet enforces purchase limits.</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card id="security" className="mb-8 bg-gray-900/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-orange-400 font-space-grotesk text-2xl">Security Considerations</CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <ul className="list-disc list-inside space-y-2">
                      <li>LazorKit configured for Solana Mainnet-beta.</li>
                      <li>On-ramp partner handles Apple Pay / Google Pay processing, KYC, and compliance.</li>
                      <li>Server-side validation of token addresses to prevent scams.</li>
                      <li>Session credentials stored securely in Keychain (iOS) / Keystore (Android).</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </main>
  );
}