'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Music, Wallet, BarChart3, Brain, Zap, Sparkles } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Home', icon: Music, gradient: 'from-purple-500 to-pink-500' },
    { href: '/generate', label: 'Generate', icon: Brain, gradient: 'from-blue-500 to-cyan-500' },
    { href: '/pricing', label: 'Pricing', icon: Wallet, gradient: 'from-green-500 to-emerald-500' },
    { href: '/dashboard', label: 'Dashboard', icon: BarChart3, gradient: 'from-orange-500 to-red-500' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-dark border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="group flex items-center space-x-3 hover-lift transition-all duration-300">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 pulse-glow">
                <Music className="h-6 w-6 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-white">AI</span>
              </div>
            </div>
            <div>
              <span className="text-2xl font-black text-white group-hover:gradient-text transition-all duration-300">
                BlockchainBeats
              </span>
              <p className="text-xs text-gray-400 -mt-1">AI Music Platform</p>
            </div>
          </Link>
          
          {/* Navigation Items */}
          <div className="flex items-center space-x-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative px-6 py-3 rounded-2xl font-bold text-sm transition-all duration-300 hover-lift ${
                    isActive
                      ? `bg-gradient-to-r ${item.gradient} text-white shadow-lg`
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                    {isActive && <Sparkles className="h-4 w-4 animate-pulse" />}
                  </div>
                  
                  {/* Hover Effect */}
                  {!isActive && (
                    <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}