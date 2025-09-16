'use client';

import { Music, Brain, Zap, Coins, BarChart3, Sparkles } from 'lucide-react';

export default function HeroGraphics() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating AI Music Elements */}
      <div className="absolute top-20 left-10 animate-float">
        <div className="w-16 h-16 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-purple-500/30">
          <Music className="h-8 w-8 text-purple-400" />
        </div>
      </div>
      
      <div className="absolute top-40 right-20 animate-float" style={{ animationDelay: '2s' }}>
        <div className="w-12 h-12 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center backdrop-blur-sm border border-blue-500/30">
          <Brain className="h-6 w-6 text-blue-400" />
        </div>
      </div>
      
      <div className="absolute bottom-32 left-1/4 animate-float" style={{ animationDelay: '4s' }}>
        <div className="w-20 h-20 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-3xl flex items-center justify-center backdrop-blur-sm border border-green-500/30">
          <Zap className="h-10 w-10 text-green-400" />
        </div>
      </div>
      
      <div className="absolute top-1/2 right-1/3 animate-float" style={{ animationDelay: '1s' }}>
        <div className="w-14 h-14 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-orange-500/30">
          <Coins className="h-7 w-7 text-orange-400" />
        </div>
      </div>
      
      <div className="absolute bottom-20 right-10 animate-float" style={{ animationDelay: '3s' }}>
        <div className="w-18 h-18 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-pink-500/30">
          <BarChart3 className="h-9 w-9 text-pink-400" />
        </div>
      </div>

      {/* Neural Network Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" className="absolute inset-0">
          <defs>
            <pattern id="neural-network" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="2" fill="url(#gradient1)" />
              <circle cx="80" cy="20" r="2" fill="url(#gradient2)" />
              <circle cx="20" cy="80" r="2" fill="url(#gradient3)" />
              <circle cx="80" cy="80" r="2" fill="url(#gradient4)" />
              <circle cx="50" cy="50" r="3" fill="url(#gradient5)" />
              <line x1="20" y1="20" x2="50" y2="50" stroke="url(#gradient1)" strokeWidth="1" opacity="0.3" />
              <line x1="80" y1="20" x2="50" y2="50" stroke="url(#gradient2)" strokeWidth="1" opacity="0.3" />
              <line x1="20" y1="80" x2="50" y2="50" stroke="url(#gradient3)" strokeWidth="1" opacity="0.3" />
              <line x1="80" y1="80" x2="50" y2="50" stroke="url(#gradient4)" strokeWidth="1" opacity="0.3" />
            </pattern>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
            <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
            <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <linearGradient id="gradient4" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
            <linearGradient id="gradient5" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e5e7eb" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#neural-network)" />
        </svg>
      </div>

      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-60 animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 4}s`
          }}
        />
      ))}

      {/* Music Waveform Background */}
      <div className="absolute bottom-0 left-0 right-0 h-32 opacity-20">
        <svg width="100%" height="100%" className="absolute bottom-0">
          <defs>
            <linearGradient id="waveform-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="50%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
          <path
            d="M0,80 Q50,20 100,60 T200,70 T300,40 T400,80 T500,30 T600,70 T700,50 T800,80 T900,40 T1000,60 T1100,70 T1200,30 T1300,80 T1400,50 T1500,70 T1600,40 T1700,80 T1800,60 T1900,70 T2000,50 L2000,100 L0,100 Z"
            fill="url(#waveform-gradient)"
            opacity="0.3"
          />
        </svg>
      </div>
    </div>
  );
}
