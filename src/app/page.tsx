import Link from 'next/link';
import { Music, Zap, Shield, TrendingUp, ArrowRight, Play, Sparkles, Brain, Coins, BarChart3 } from 'lucide-react';
import HeroGraphics from '@/components/HeroGraphics';
import RealStockPhotos from '@/components/RealStockPhotos';

export default function HomePage() {
  return (
    <>
      {/* Animated Background */}
      <div className="animated-bg"></div>
      
      {/* Hero Graphics */}
      <HeroGraphics />
      
      {/* Real Stock Photos */}
      <RealStockPhotos />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center py-32 relative">
          {/* Floating Music Notes */}
          <div className="absolute top-20 left-10 music-note opacity-30">
            <Music className="h-8 w-8 text-purple-400" />
          </div>
          <div className="absolute top-40 right-20 music-note opacity-20" style={{ animationDelay: '1s' }}>
            <Music className="h-6 w-6 text-pink-400" />
          </div>
          <div className="absolute bottom-20 left-1/4 music-note opacity-25" style={{ animationDelay: '2s' }}>
            <Music className="h-10 w-10 text-blue-400" />
          </div>
          
          <div className="max-w-5xl mx-auto">
            <div className="slide-in-up">
              <h1 className="text-7xl md:text-8xl font-black mb-8 leading-tight">
                <span className="gradient-text drop-shadow-2xl">AI Music</span>
                <br />
                <span className="text-white drop-shadow-2xl">Meets</span>
                <br />
                <span className="gradient-text drop-shadow-2xl">Blockchain</span>
              </h1>
            </div>
            
            <div className="slide-in-up" style={{ animationDelay: '0.3s' }}>
              <p className="text-2xl md:text-3xl text-white mb-12 max-w-4xl mx-auto leading-relaxed drop-shadow-lg">
                The future of music creation and monetization is here. 
                <span className="neon-purple font-bold"> Generate</span>, 
                <span className="neon-pink font-bold"> own</span>, and 
                <span className="neon-blue font-bold"> monetize</span> AI-powered music with blockchain technology.
              </p>
            </div>
            
            <div className="slide-in-up flex flex-col sm:flex-row gap-6 justify-center" style={{ animationDelay: '0.6s' }}>
              <Link
                href="/generate"
                className="group relative inline-flex items-center px-12 py-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-xl rounded-2xl hover-lift hover-glow transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <Play className="h-6 w-6 mr-3 relative z-10" />
                <span className="relative z-10">Generate Music Now</span>
                <Sparkles className="h-5 w-5 ml-3 relative z-10" />
              </Link>
              
              <Link
                href="/pricing"
                className="group glass hover-lift inline-flex items-center px-12 py-6 text-white font-bold text-xl rounded-2xl transition-all duration-300"
              >
                <BarChart3 className="h-6 w-6 mr-3" />
                <span>View Pricing Models</span>
                <ArrowRight className="h-6 w-6 ml-3 group-hover:translate-x-2 transition-transform duration-300" />
              </Link>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="py-32 relative">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-20 slide-in-up">
              <h2 className="text-5xl font-black text-white mb-6">
                How <span className="gradient-text">BlockchainBeats</span> Works
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Three revolutionary steps that are transforming the music industry forever
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center slide-in-left group">
                <div className="relative mb-8">
                  <div className="glass-dark w-24 h-24 rounded-3xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 pulse-glow">
                    <Brain className="h-12 w-12 text-purple-400" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-white">AI</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">1. AI Music Generation</h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Describe your musical vision and watch our advanced AI create unique, 
                  professional-quality tracks in seconds. From lofi hip-hop to orchestral symphonies.
                </p>
              </div>

              <div className="text-center slide-in-up group" style={{ animationDelay: '0.2s' }}>
                <div className="relative mb-8">
                  <div className="glass-dark w-24 h-24 rounded-3xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 pulse-glow">
                    <Shield className="h-12 w-12 text-blue-400" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-white">BC</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">2. Blockchain Ownership</h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Purchase tracks using Solana or custom ArtistCoin tokens. 
                  Own your music with verifiable blockchain certificates and unlock exclusive benefits.
                </p>
              </div>

              <div className="text-center slide-in-right group" style={{ animationDelay: '0.4s' }}>
                <div className="relative mb-8">
                  <div className="glass-dark w-24 h-24 rounded-3xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 pulse-glow">
                    <TrendingUp className="h-12 w-12 text-green-400" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-white">$</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">3. Monetize & Earn</h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Artists earn directly through blockchain transactions. 
                  Fans get exclusive access, voting rights, and potential token appreciation.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Blockchain Models Section */}
        <div className="py-32 relative">
          <div className="text-center mb-20 slide-in-up">
            <h2 className="text-5xl font-black text-white mb-6">
              Choose Your <span className="gradient-text">Blockchain</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Two powerful blockchain ecosystems, each offering unique advantages for artists and fans
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Solana Model */}
            <div className="group slide-in-left">
              <div className="glass-dark rounded-3xl p-10 hover-lift transition-all duration-500 border border-blue-500/20 hover:border-blue-500/40">
                <div className="flex items-center mb-8">
                  <div className="relative">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mr-6 group-hover:scale-110 transition-transform duration-300">
                      <Zap className="h-8 w-8 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-white">SOL</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-white">Solana Network</h3>
                    <p className="text-blue-400 font-semibold text-lg">Public Blockchain</p>
                  </div>
                </div>
                
                <div className="mb-8">
                  <div className="text-4xl font-black text-white mb-2">0.05 - 0.2 SOL</div>
                  <div className="text-gray-400 text-lg">per track</div>
                </div>
                
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start group/item">
                    <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mr-4 mt-1 group-hover/item:scale-110 transition-transform duration-200">
                      <span className="text-xs font-bold text-white">✓</span>
                    </div>
                    <span className="text-gray-300 text-lg">Lightning-fast transactions (sub-second)</span>
                  </li>
                  <li className="flex items-start group/item">
                    <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mr-4 mt-1 group-hover/item:scale-110 transition-transform duration-200">
                      <span className="text-xs font-bold text-white">✓</span>
                    </div>
                    <span className="text-gray-300 text-lg">Extremely low transaction fees</span>
                  </li>
                  <li className="flex items-start group/item">
                    <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mr-4 mt-1 group-hover/item:scale-110 transition-transform duration-200">
                      <span className="text-xs font-bold text-white">✓</span>
                    </div>
                    <span className="text-gray-300 text-lg">Use existing SOL from any wallet</span>
          </li>
                  <li className="flex items-start group/item">
                    <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mr-4 mt-1 group-hover/item:scale-110 transition-transform duration-200">
                      <span className="text-xs font-bold text-white">✓</span>
                    </div>
                    <span className="text-gray-300 text-lg">Global accessibility & security</span>
          </li>
                </ul>
                
                <div className="glass rounded-2xl p-6 mb-8">
                  <h4 className="font-bold text-blue-300 mb-2 text-lg">Best For:</h4>
                  <p className="text-blue-100 text-sm">
                    Users who want to use established cryptocurrency and prefer the security 
                    of a proven blockchain network with global reach.
                  </p>
                </div>
                
                <Link
                  href="/generate"
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-4 px-8 rounded-2xl font-bold text-lg hover-lift hover-glow transition-all duration-300 flex items-center justify-center group"
                >
                  <Zap className="h-6 w-6 mr-3" />
                  Try with Solana
                  <ArrowRight className="h-5 w-5 ml-3 group-hover:translate-x-2 transition-transform duration-300" />
                </Link>
              </div>
            </div>

            {/* Custom Token Model */}
            <div className="group slide-in-right">
              <div className="glass-dark rounded-3xl p-10 hover-lift transition-all duration-500 border border-purple-500/20 hover:border-purple-500/40 relative">
                <div className="absolute top-6 right-6 bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 py-2 rounded-full text-sm font-bold">
                  Recommended
                </div>
                
                <div className="flex items-center mb-8">
                  <div className="relative">
                    <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mr-6 group-hover:scale-110 transition-transform duration-300">
                      <Shield className="h-8 w-8 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-white">AC</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-white">ArtistCoin</h3>
                    <p className="text-purple-400 font-semibold text-lg">Custom Blockchain</p>
                  </div>
                </div>
                
                <div className="mb-8">
                  <div className="text-4xl font-black text-white mb-2">25 - 100 ARTIST</div>
                  <div className="text-gray-400 text-lg">per track</div>
                </div>
                
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start group/item">
                    <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-4 mt-1 group-hover/item:scale-110 transition-transform duration-200">
                      <span className="text-xs font-bold text-white">★</span>
                    </div>
                    <span className="text-gray-300 text-lg">Exclusive fan community access</span>
                  </li>
                  <li className="flex items-start group/item">
                    <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-4 mt-1 group-hover/item:scale-110 transition-transform duration-200">
                      <span className="text-xs font-bold text-white">★</span>
                    </div>
                    <span className="text-gray-300 text-lg">Early access to new releases</span>
                  </li>
                  <li className="flex items-start group/item">
                    <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-4 mt-1 group-hover/item:scale-110 transition-transform duration-200">
                      <span className="text-xs font-bold text-white">★</span>
                    </div>
                    <span className="text-gray-300 text-lg">Voting rights on future music</span>
                  </li>
                  <li className="flex items-start group/item">
                    <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-4 mt-1 group-hover/item:scale-110 transition-transform duration-200">
                      <span className="text-xs font-bold text-white">★</span>
                    </div>
                    <span className="text-gray-300 text-lg">Direct artist revenue support</span>
                  </li>
                </ul>
                
                <div className="glass rounded-2xl p-6 mb-8">
                  <h4 className="font-bold text-purple-300 mb-2 text-lg">Best For:</h4>
                  <p className="text-purple-100 text-sm">
                    Dedicated fans who want exclusive access, community benefits, and closer 
                    connection with their favorite artist through token ownership.
                  </p>
                </div>
                
                <Link
                  href="/generate"
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 px-8 rounded-2xl font-bold text-lg hover-lift hover-glow transition-all duration-300 flex items-center justify-center group"
                >
                  <Coins className="h-6 w-6 mr-3" />
                  Try with ArtistCoin
                  <ArrowRight className="h-5 w-5 ml-3 group-hover:translate-x-2 transition-transform duration-300" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Demo Notice */}
        <div className="py-20">
          <div className="glass rounded-3xl p-12 text-center max-w-4xl mx-auto hover-lift">
            <div className="w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Sparkles className="h-10 w-10 text-black" />
            </div>
            <h3 className="text-3xl font-bold text-white mb-4">Demo Mode Active</h3>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              This is a proof-of-concept demonstration showcasing the future of music creation and monetization. 
              All transactions are simulated and no real cryptocurrency is required.
            </p>
            <Link
              href="/generate"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold text-lg rounded-2xl hover-lift hover-glow transition-all duration-300"
            >
              <Play className="h-6 w-6 mr-3" />
              Try the Demo
              <ArrowRight className="h-5 w-5 ml-3" />
            </Link>
          </div>
        </div>
    </div>
    </>
  );
}