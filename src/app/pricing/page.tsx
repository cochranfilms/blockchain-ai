import Link from 'next/link';
import { Check, Zap, Shield, Star, ArrowRight, Coins, BarChart3, TrendingUp, Users, Globe, Lock, Sparkles } from 'lucide-react';
import RealStockPhotos from '@/components/RealStockPhotos';

export default function PricingPage() {
  return (
    <>
      {/* Animated Background */}
      <div className="animated-bg"></div>
      
      {/* Real Stock Photos */}
      <RealStockPhotos />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center py-20 slide-in-up">
          <div className="relative inline-block mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center mx-auto pulse-glow">
              <BarChart3 className="h-10 w-10 text-white" />
            </div>
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-white">$</span>
            </div>
          </div>
          <h1 className="text-6xl font-black text-white mb-6">
            <span className="gradient-text">Blockchain Payment Models</span>
          </h1>
          <p className="text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Choose between two revolutionary blockchain ecosystems. Each offers unique advantages 
            for both artists and fans in the AI music ecosystem.
          </p>
        </div>

        {/* Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Solana Model */}
          <div className="group slide-in-left">
            <div className="glass-dark rounded-3xl p-10 hover-lift transition-all duration-500 border border-blue-500/20 hover:border-blue-500/40 relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-blue-500/10 to-cyan-500/10 rounded-full translate-y-12 -translate-x-12"></div>
              
              <div className="relative z-10">
                <div className="flex items-center mb-8">
                  <div className="relative">
                    <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl flex items-center justify-center mr-6 group-hover:scale-110 transition-transform duration-300 pulse-glow">
                      <Zap className="h-10 w-10 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-white">SOL</span>
                    </div>
                  </div>
                  <div>
                    <h2 className="text-4xl font-black text-white">Solana Network</h2>
                    <p className="text-blue-400 font-bold text-xl">Public Blockchain</p>
                  </div>
                </div>
                
                <div className="mb-8">
                  <div className="text-5xl font-black text-white mb-2">0.05 - 0.2 SOL</div>
                  <div className="text-gray-400 text-xl">per track</div>
                </div>
                
                <ul className="space-y-6 mb-10">
                  <li className="flex items-start group/item">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mr-4 mt-1 group-hover/item:scale-110 transition-transform duration-200">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <span className="text-white text-lg font-semibold">Lightning-fast transactions</span>
                      <p className="text-gray-400 text-sm">Sub-second confirmation times</p>
                    </div>
                  </li>
                  <li className="flex items-start group/item">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mr-4 mt-1 group-hover/item:scale-110 transition-transform duration-200">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <span className="text-white text-lg font-semibold">Extremely low fees</span>
                      <p className="text-gray-400 text-sm">Fraction of a cent per transaction</p>
                    </div>
                  </li>
                  <li className="flex items-start group/item">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mr-4 mt-1 group-hover/item:scale-110 transition-transform duration-200">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <span className="text-white text-lg font-semibold">Use existing SOL</span>
                      <p className="text-gray-400 text-sm">From any compatible wallet</p>
                    </div>
                  </li>
                  <li className="flex items-start group/item">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mr-4 mt-1 group-hover/item:scale-110 transition-transform duration-200">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <span className="text-white text-lg font-semibold">Global accessibility</span>
                      <p className="text-gray-400 text-sm">Decentralized and secure network</p>
                    </div>
                  </li>
                </ul>
                
                <div className="glass rounded-2xl p-6 mb-8">
                  <h4 className="font-bold text-blue-300 mb-3 text-lg flex items-center">
                    <Globe className="h-5 w-5 mr-2" />
                    Best For
                  </h4>
                  <p className="text-blue-100">
                    Users who want to use established cryptocurrency and prefer the security 
                    of a proven blockchain network with global reach and low costs.
                  </p>
                </div>
                
                <Link
                  href="/generate"
                  className="group/btn w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-5 px-8 rounded-2xl font-bold text-xl hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 flex items-center justify-center hover-lift"
                >
                  <Zap className="h-6 w-6 mr-3" />
                  Try with Solana
                  <ArrowRight className="h-6 w-6 ml-3 group-hover/btn:translate-x-2 transition-transform duration-300" />
                </Link>
              </div>
            </div>
          </div>

          {/* Custom Token Model */}
          <div className="group slide-in-right">
            <div className="glass-dark rounded-3xl p-10 hover-lift transition-all duration-500 border border-purple-500/20 hover:border-purple-500/40 relative overflow-hidden">
              {/* Recommended Badge */}
              <div className="absolute top-6 right-6 bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-6 py-3 rounded-full text-sm font-bold z-20">
                Recommended
              </div>
              
              {/* Background Pattern */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-purple-500/10 to-pink-500/10 rounded-full translate-y-12 -translate-x-12"></div>
              
              <div className="relative z-10">
                <div className="flex items-center mb-8">
                  <div className="relative">
                    <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center mr-6 group-hover:scale-110 transition-transform duration-300 pulse-glow">
                      <Shield className="h-10 w-10 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-white">AC</span>
                    </div>
                  </div>
                  <div>
                    <h2 className="text-4xl font-black text-white">ArtistCoin</h2>
                    <p className="text-purple-400 font-bold text-xl">Custom Blockchain</p>
                  </div>
                </div>
                
                <div className="mb-8">
                  <div className="text-5xl font-black text-white mb-2">25 - 100 ARTIST</div>
                  <div className="text-gray-400 text-xl">per track</div>
                </div>
                
                <ul className="space-y-6 mb-10">
                  <li className="flex items-start group/item">
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-4 mt-1 group-hover/item:scale-110 transition-transform duration-200">
                      <Star className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <span className="text-white text-lg font-semibold">Exclusive fan community</span>
                      <p className="text-gray-400 text-sm">Access to private artist channels</p>
                    </div>
                  </li>
                  <li className="flex items-start group/item">
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-4 mt-1 group-hover/item:scale-110 transition-transform duration-200">
                      <Star className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <span className="text-white text-lg font-semibold">Early access releases</span>
                      <p className="text-gray-400 text-sm">Get new music before everyone else</p>
                    </div>
                  </li>
                  <li className="flex items-start group/item">
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-4 mt-1 group-hover/item:scale-110 transition-transform duration-200">
                      <Star className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <span className="text-white text-lg font-semibold">Voting rights</span>
                      <p className="text-gray-400 text-sm">Influence future music direction</p>
                    </div>
                  </li>
                  <li className="flex items-start group/item">
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-4 mt-1 group-hover/item:scale-110 transition-transform duration-200">
                      <Star className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <span className="text-white text-lg font-semibold">Direct artist support</span>
                      <p className="text-gray-400 text-sm">100% of revenue goes to the artist</p>
                    </div>
                  </li>
                </ul>
                
                <div className="glass rounded-2xl p-6 mb-8">
                  <h4 className="font-bold text-purple-300 mb-3 text-lg flex items-center">
                    <Users className="h-5 w-5 mr-2" />
                    Best For
                  </h4>
                  <p className="text-purple-100">
                    Dedicated fans who want exclusive access, community benefits, and closer 
                    connection with their favorite artist through token ownership.
                  </p>
                </div>
                
                <Link
                  href="/generate"
                  className="group/btn w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-5 px-8 rounded-2xl font-bold text-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 flex items-center justify-center hover-lift"
                >
                  <Coins className="h-6 w-6 mr-3" />
                  Try with ArtistCoin
                  <ArrowRight className="h-6 w-6 ml-3 group-hover/btn:translate-x-2 transition-transform duration-300" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="py-20">
          <div className="glass-dark rounded-3xl p-12 mb-20 slide-in-up">
            <h2 className="text-4xl font-black text-white mb-12 text-center">
              How <span className="gradient-text">Blockchain Payments</span> Work
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center group">
                <div className="relative mb-8">
                  <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 pulse-glow">
                    <span className="text-3xl font-black text-white">1</span>
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
                    <Lock className="h-4 w-4 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Connect Wallet</h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Connect your Phantom wallet (for SOL) or ArtistCoin wallet to the platform 
                  with secure, encrypted authentication.
                </p>
              </div>
              
              <div className="text-center group">
                <div className="relative mb-8">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 pulse-glow">
                    <span className="text-3xl font-black text-white">2</span>
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Confirm Transaction</h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Review the track price and confirm the blockchain transaction in your wallet 
                  with transparent, immutable records.
                </p>
              </div>
              
              <div className="text-center group">
                <div className="relative mb-8">
                  <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-3xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 pulse-glow">
                    <span className="text-3xl font-black text-white">3</span>
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center">
                    <Star className="h-4 w-4 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Own the Track</h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Once confirmed, you own the full track with download rights, 
                  blockchain proof of ownership, and commercial usage rights.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="py-20">
          <div className="glass rounded-3xl p-12">
            <h2 className="text-4xl font-black text-white mb-16 text-center">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div className="group">
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-400 transition-colors duration-300">
                    Why use blockchain for music?
                  </h3>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    Blockchain ensures transparent, secure transactions and gives artists direct revenue 
                    without intermediaries. It also provides proof of ownership for digital music and 
                    enables new monetization models.
                  </p>
                </div>
                
                <div className="group">
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-400 transition-colors duration-300">
                    Is this real cryptocurrency?
                  </h3>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    This is a demo using testnet tokens. No real money is required or transferred. 
                    In production, this would use real SOL and custom tokens with actual value.
                  </p>
                </div>
              </div>
              
              <div className="space-y-8">
                <div className="group">
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-400 transition-colors duration-300">
                    What happens after purchase?
                  </h3>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    You receive full ownership rights to the AI-generated track, including download 
                    access, a blockchain certificate of authenticity, and commercial usage rights.
                  </p>
                </div>
                
                <div className="group">
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-400 transition-colors duration-300">
                    Can I resell purchased tracks?
                  </h3>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    With blockchain ownership, secondary markets become possible. This demo focuses 
                    on primary sales, but resale functionality could be added for additional revenue streams.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}