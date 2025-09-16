'use client';

import { useState } from 'react';
import { Wallet, ExternalLink, CheckCircle, Zap, Coins, Sparkles, Shield, Loader2 } from 'lucide-react';
import { MOCK_WALLET_BALANCE } from '@/lib/mockData';
import toast from 'react-hot-toast';

interface WalletConnectProps {
  onConnect?: (walletType: 'phantom' | 'custom') => void;
}

export default function WalletConnect({ onConnect }: WalletConnectProps) {
  const [connectedWallet, setConnectedWallet] = useState<'phantom' | 'custom' | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  const connectWallet = async (type: 'phantom' | 'custom') => {
    setIsConnecting(true);
    
    // Simulate connection delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setConnectedWallet(type);
    setIsConnecting(false);
    
    const walletName = type === 'phantom' ? 'Phantom Wallet' : 'ArtistCoin Wallet';
    toast.success(`${walletName} connected successfully!`);
    
    if (onConnect) {
      onConnect(type);
    }
  };

  const disconnectWallet = () => {
    setConnectedWallet(null);
    toast.success('Wallet disconnected');
  };

  if (connectedWallet) {
    return (
      <div className="glass-dark rounded-2xl p-6 border border-green-500/20 hover-lift transition-all duration-300">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center pulse-glow">
              <CheckCircle className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-xl font-bold text-white">
                {connectedWallet === 'phantom' ? 'Phantom Wallet' : 'ArtistCoin Wallet'} Connected
              </p>
              <p className="text-green-300">
                {connectedWallet === 'phantom' 
                  ? `${MOCK_WALLET_BALANCE.sol} SOL available`
                  : `${MOCK_WALLET_BALANCE.artistCoin} ARTIST available`
                }
              </p>
            </div>
          </div>
          <button
            onClick={disconnectWallet}
            className="group px-4 py-2 glass border border-white/20 text-white rounded-xl font-semibold hover:bg-white/10 transition-all duration-300 hover-lift"
          >
            Disconnect
          </button>
        </div>
        
        {/* Balance Display */}
        <div className="glass rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                connectedWallet === 'phantom' 
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500' 
                  : 'bg-gradient-to-r from-purple-500 to-pink-500'
              }`}>
                {connectedWallet === 'phantom' ? <Zap className="h-4 w-4 text-white" /> : <Coins className="h-4 w-4 text-white" />}
              </div>
              <div>
                <div className="text-white font-bold">
                  {connectedWallet === 'phantom' ? 'SOL Balance' : 'ArtistCoin Balance'}
                </div>
                <div className="text-gray-400 text-sm">
                  {connectedWallet === 'phantom' ? 'Solana Network' : 'Custom Blockchain'}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-black text-white">
                {connectedWallet === 'phantom' ? MOCK_WALLET_BALANCE.sol : MOCK_WALLET_BALANCE.artistCoin}
              </div>
              <div className="text-sm text-gray-400">
                {connectedWallet === 'phantom' ? 'SOL' : 'ARTIST'}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center mx-auto mb-4 pulse-glow">
          <Wallet className="h-8 w-8 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Connect Your Wallet</h3>
        <p className="text-gray-400">Choose your preferred blockchain wallet to continue</p>
      </div>
      
      <div className="grid grid-cols-1 gap-6">
        {/* Phantom Wallet */}
        <button
          onClick={() => connectWallet('phantom')}
          disabled={isConnecting}
          className="group p-8 glass-dark rounded-2xl hover:bg-white/5 hover:border-blue-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover-lift border border-white/10"
        >
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Zap className="h-8 w-8 text-white" />
            </div>
            <div className="text-left flex-1">
              <h4 className="text-xl font-bold text-white mb-1">Phantom Wallet</h4>
              <p className="text-blue-400 font-semibold">Solana Network</p>
            </div>
            <div className="flex items-center text-blue-400">
              <ExternalLink className="h-4 w-4 mr-2" />
              <span className="text-sm font-semibold">Testnet</span>
            </div>
          </div>
          <div className="text-left">
            <p className="text-gray-300 mb-4 leading-relaxed">
              Connect your Phantom wallet to purchase tracks with SOL. Fast, secure, and globally accessible.
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm text-gray-400">
                <span className="flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                  Fast Transactions
                </span>
                <span className="flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                  Low Fees
                </span>
              </div>
              <div className="text-blue-400 font-semibold">
                {MOCK_WALLET_BALANCE.sol} SOL Available
              </div>
            </div>
          </div>
        </button>

        {/* Custom ArtistCoin Wallet */}
        <button
          onClick={() => connectWallet('custom')}
          disabled={isConnecting}
          className="group p-8 glass-dark rounded-2xl hover:bg-white/5 hover:border-purple-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover-lift border border-white/10"
        >
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Coins className="h-8 w-8 text-white" />
            </div>
            <div className="text-left flex-1">
              <h4 className="text-xl font-bold text-white mb-1">ArtistCoin Wallet</h4>
              <p className="text-purple-400 font-semibold">Custom Blockchain</p>
            </div>
            <div className="flex items-center text-purple-400">
              <Shield className="h-4 w-4 mr-2" />
              <span className="text-sm font-semibold">Demo</span>
            </div>
          </div>
          <div className="text-left">
            <p className="text-gray-300 mb-4 leading-relaxed">
              Use the artist&apos;s custom token for exclusive benefits, community access, and direct artist support.
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm text-gray-400">
                <span className="flex items-center">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>
                  Exclusive Access
                </span>
                <span className="flex items-center">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>
                  Voting Rights
                </span>
              </div>
              <div className="text-purple-400 font-semibold">
                {MOCK_WALLET_BALANCE.artistCoin} ARTIST Available
              </div>
            </div>
          </div>
        </button>
      </div>

      {isConnecting && (
        <div className="text-center py-8">
          <div className="inline-flex items-center space-x-3 text-white">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <Loader2 className="h-4 w-4 animate-spin text-white" />
            </div>
            <span className="text-lg font-semibold">Connecting wallet...</span>
          </div>
        </div>
      )}
    </div>
  );
}