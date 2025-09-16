'use client';

import { useState } from 'react';
import MusicGenerator from '@/components/MusicGenerator';
import PurchaseFlow from '@/components/PurchaseFlow';
import { MusicTrack } from '@/types';
import { Brain, Zap, Coins, BarChart3, Play, Download, Sparkles } from 'lucide-react';
import RealStockPhotos from '@/components/RealStockPhotos';

export default function GeneratePage() {
  const [selectedTrack, setSelectedTrack] = useState<MusicTrack | null>(null);

  const handleTrackSelect = (track: MusicTrack) => {
    setSelectedTrack(track);
  };

  const handlePurchaseComplete = (track: MusicTrack) => {
    // In a real app, this would update the track in a database
    console.log('Purchase completed for track:', track);
    setSelectedTrack(null);
  };

  return (
    <>
      {/* Animated Background */}
      <div className="animated-bg"></div>
      
      {/* Real Stock Photos */}
      <RealStockPhotos />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center py-16 slide-in-up">
          <div className="relative inline-block mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center mx-auto pulse-glow">
              <Brain className="h-10 w-10 text-white" />
            </div>
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-white">AI</span>
            </div>
          </div>
          <h1 className="text-6xl font-black text-white mb-4">
            <span className="gradient-text">AI Music Generator</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Create unique AI-generated music tracks and purchase them using cutting-edge blockchain technology
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-20">
          {/* Music Generator - Takes up 2 columns */}
          <div className="lg:col-span-2">
            <MusicGenerator onTrackGenerated={handleTrackSelect} />
            
            {/* Instructions */}
            <div className="mt-12 glass rounded-2xl p-8 slide-in-up">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Sparkles className="h-6 w-6 mr-3 text-yellow-400" />
                How to Use
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-white/5 rounded-xl hover:bg-white/10 transition-colors duration-300">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-xl font-bold text-white">1</span>
                  </div>
                  <h4 className="font-bold text-white mb-2">Describe Music</h4>
                  <p className="text-gray-400 text-sm">
                    Enter a detailed description of the music you want to generate
                  </p>
                </div>
                
                <div className="text-center p-6 bg-white/5 rounded-xl hover:bg-white/10 transition-colors duration-300">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-xl font-bold text-white">2</span>
                  </div>
                  <h4 className="font-bold text-white mb-2">AI Generation</h4>
                  <p className="text-gray-400 text-sm">
                    Watch our AI create your unique track in seconds
                  </p>
                </div>
                
                <div className="text-center p-6 bg-white/5 rounded-xl hover:bg-white/10 transition-colors duration-300">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-xl font-bold text-white">3</span>
                  </div>
                  <h4 className="font-bold text-white mb-2">Purchase & Own</h4>
                  <p className="text-gray-400 text-sm">
                    Buy the track with blockchain and own it forever
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Purchase Flow - Takes up 1 column */}
          <div className="lg:col-span-1">
            {selectedTrack ? (
              <PurchaseFlow 
                track={selectedTrack} 
                onPurchaseComplete={handlePurchaseComplete}
              />
            ) : (
              <div className="glass-dark rounded-2xl p-8 hover-lift transition-all duration-300">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Zap className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Purchase Track</h3>
                  <p className="text-gray-400">
                    Generate a music track first to see purchase options here
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div className="glass rounded-xl p-4">
                    <h4 className="font-bold text-white mb-3 flex items-center">
                      <Coins className="h-5 w-5 mr-2 text-purple-400" />
                      Available Payment Methods
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                            <Zap className="h-4 w-4 text-white" />
                          </div>
                          <span className="text-white font-medium">Solana (SOL)</span>
                        </div>
                        <span className="text-xs text-gray-400">Public Blockchain</span>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                            <Coins className="h-4 w-4 text-white" />
                          </div>
                          <span className="text-white font-medium">ArtistCoin</span>
                        </div>
                        <span className="text-xs text-gray-400">Custom Token</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="glass rounded-xl p-4">
                    <h4 className="font-bold text-white mb-3 flex items-center">
                      <BarChart3 className="h-5 w-5 mr-2 text-green-400" />
                      Demo Features
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-400">
                      <li className="flex items-center">
                        <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                        AI music generation simulation
                      </li>
                      <li className="flex items-center">
                        <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                        Mock blockchain transactions
                      </li>
                      <li className="flex items-center">
                        <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                        Wallet connection demo
                      </li>
                      <li className="flex items-center">
                        <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                        Purchase flow walkthrough
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}