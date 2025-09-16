'use client';

import { useState } from 'react';
import { ShoppingCart, Loader2, CheckCircle, AlertCircle, Zap, Coins, Download, ArrowRight, Sparkles, Shield } from 'lucide-react';
import { MusicTrack } from '@/types';
import WalletConnect from './WalletConnect';
import toast from 'react-hot-toast';

interface PurchaseFlowProps {
  track: MusicTrack;
  onPurchaseComplete?: (track: MusicTrack) => void;
}

export default function PurchaseFlow({ track, onPurchaseComplete }: PurchaseFlowProps) {
  const [connectedWallet, setConnectedWallet] = useState<'phantom' | 'custom' | null>(null);
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [purchaseStatus, setPurchaseStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');

  const handleWalletConnect = (walletType: 'phantom' | 'custom') => {
    setConnectedWallet(walletType);
  };

  const handlePurchase = async () => {
    if (!connectedWallet) {
      toast.error('Please connect a wallet first');
      return;
    }

    setIsPurchasing(true);
    setPurchaseStatus('processing');

    try {
      // Simulate blockchain transaction
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Simulate random success/failure for demo
      const success = Math.random() > 0.1; // 90% success rate
      
      if (success) {
        setPurchaseStatus('success');
        toast.success('Purchase successful! Track unlocked.');
        
        if (onPurchaseComplete) {
          onPurchaseComplete({ ...track, isPurchased: true });
        }
      } else {
        setPurchaseStatus('error');
        toast.error('Transaction failed. Please try again.');
      }
    } catch {
      setPurchaseStatus('error');
      toast.error('Purchase failed. Please try again.');
    } finally {
      setIsPurchasing(false);
    }
  };

  const resetPurchase = () => {
    setPurchaseStatus('idle');
    setConnectedWallet(null);
  };

  if (purchaseStatus === 'success') {
    return (
      <div className="glass-dark rounded-3xl p-8 border border-green-500/20 hover-lift transition-all duration-300">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-3xl flex items-center justify-center mx-auto mb-6 pulse-glow">
            <CheckCircle className="h-10 w-10 text-white" />
          </div>
          <h3 className="text-3xl font-black text-white mb-2">Purchase Successful!</h3>
          <p className="text-xl text-green-300">You now own &quot;{track.title}&quot;</p>
        </div>
        
        <div className="space-y-6">
          <div className="glass rounded-2xl p-6">
            <h4 className="text-xl font-bold text-white mb-4 flex items-center">
              <Shield className="h-6 w-6 mr-3 text-blue-400" />
              Transaction Details
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Amount:</span>
                <span className="text-white font-semibold">{track.price} {track.currency}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Network:</span>
                <span className="text-white font-semibold">
                  {connectedWallet === 'phantom' ? 'Solana Devnet' : 'Custom Blockchain'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Status:</span>
                <span className="text-green-400 font-semibold flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                  Confirmed
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Block:</span>
                <span className="text-white font-semibold">#{Math.floor(Math.random() * 1000000)}</span>
              </div>
            </div>
          </div>
          
          <div className="flex space-x-4">
            <button className="flex-1 group bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 px-6 rounded-2xl font-bold text-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 flex items-center justify-center hover-lift">
              <Download className="h-6 w-6 mr-3" />
              Download Track
              <ArrowRight className="h-5 w-5 ml-3 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            <button 
              onClick={resetPurchase}
              className="px-6 py-4 glass border border-white/20 text-white rounded-2xl font-bold hover:bg-white/10 transition-all duration-300 hover-lift"
            >
              Buy Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (purchaseStatus === 'error') {
    return (
      <div className="glass-dark rounded-3xl p-8 border border-red-500/20 hover-lift transition-all duration-300">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-red-500 to-pink-500 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="h-10 w-10 text-white" />
          </div>
          <h3 className="text-3xl font-black text-white mb-2">Purchase Failed</h3>
          <p className="text-xl text-red-300">Transaction could not be completed</p>
        </div>
        
        <div className="space-y-6">
          <div className="glass rounded-2xl p-6">
            <p className="text-red-200 text-lg leading-relaxed">
              The transaction failed. This could be due to insufficient funds, network issues, 
              or other blockchain-related problems. Please try again or contact support.
            </p>
          </div>
          
          <div className="flex space-x-4">
            <button 
              onClick={handlePurchase}
              className="flex-1 group bg-gradient-to-r from-red-600 to-pink-600 text-white py-4 px-6 rounded-2xl font-bold text-lg hover:from-red-700 hover:to-pink-700 transition-all duration-300 flex items-center justify-center hover-lift"
            >
              <Zap className="h-6 w-6 mr-3" />
              Try Again
            </button>
            <button 
              onClick={resetPurchase}
              className="px-6 py-4 glass border border-white/20 text-white rounded-2xl font-bold hover:bg-white/10 transition-all duration-300 hover-lift"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-dark rounded-3xl p-8 hover-lift transition-all duration-300">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4 pulse-glow">
          <ShoppingCart className="h-8 w-8 text-white" />
        </div>
        <h3 className="text-3xl font-black text-white mb-2">Purchase Track</h3>
        <p className="text-gray-400">Complete your purchase using blockchain technology</p>
      </div>

      {/* Track Info */}
      <div className="glass rounded-2xl p-6 mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
            <Zap className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1">
            <h4 className="text-xl font-bold text-white">{track.title}</h4>
            <p className="text-gray-400 text-sm">{track.prompt}</p>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <div className="text-3xl font-black text-white">
              {track.price} {track.currency}
            </div>
            <div className="text-sm text-gray-400">
              {track.currency === 'SOL' ? 'Solana Network' : 'Custom Blockchain'}
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-400">Genre</div>
            <div className="text-lg font-semibold text-purple-400">{track.genre}</div>
          </div>
        </div>
      </div>

      {!connectedWallet ? (
        <WalletConnect onConnect={handleWalletConnect} />
      ) : (
        <div className="space-y-6">
          {/* Demo Notice */}
          <div className="glass rounded-2xl p-6 border border-yellow-500/20">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-xs font-bold text-black">!</span>
              </div>
              <div>
                <p className="text-yellow-200 font-semibold mb-1">Demo Mode Active</p>
                <p className="text-yellow-300 text-sm">
                  This is a simulated transaction. No real cryptocurrency will be transferred.
                </p>
              </div>
            </div>
          </div>

          {/* Purchase Button */}
          <button
            onClick={handlePurchase}
            disabled={isPurchasing}
            className="group w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-5 px-8 rounded-2xl font-bold text-xl hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center space-x-3 hover-lift"
          >
            {isPurchasing ? (
              <>
                <Loader2 className="h-6 w-6 animate-spin" />
                <span>Processing Transaction...</span>
              </>
            ) : (
              <>
                <ShoppingCart className="h-6 w-6" />
                <span>Purchase Track</span>
                <Sparkles className="h-5 w-5" />
              </>
            )}
          </button>

          {/* Processing Status */}
          {purchaseStatus === 'processing' && (
            <div className="glass rounded-2xl p-6 border border-blue-500/20">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                  <Loader2 className="h-4 w-4 text-white animate-spin" />
                </div>
                <div>
                  <p className="text-blue-200 font-semibold">Transaction Submitted</p>
                  <p className="text-blue-300 text-sm">
                    Waiting for blockchain confirmation...
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}