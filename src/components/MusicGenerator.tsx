'use client';

import { useState } from 'react';
import { Music, Loader2, Sparkles, Brain, Zap, Play, Pause, Volume2, Download } from 'lucide-react';
import AudioPlayer from './AudioPlayer';
import { MusicTrack } from '@/types';
import { generateMockTrack } from '@/lib/mockData';
import toast from 'react-hot-toast';

interface MusicGeneratorProps {
  onTrackGenerated?: (track: MusicTrack) => void;
}

export default function MusicGenerator({ onTrackGenerated }: MusicGeneratorProps) {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedTrack, setGeneratedTrack] = useState<MusicTrack | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a music prompt');
      return;
    }

    setIsGenerating(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    try {
      const track = generateMockTrack(prompt);
      setGeneratedTrack(track);
      toast.success('Music generated successfully!');
      
      if (onTrackGenerated) {
        onTrackGenerated(track);
      }
    } catch {
      toast.error('Failed to generate music. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const promptSuggestions = [
    'lofi hip-hop beat with vinyl crackle',
    'reggae style track with island drums',
    'upbeat electronic dance music',
    'ambient space music with synthesizers',
    'jazz piano with smooth saxophone',
    'rock guitar riff with heavy drums',
  ];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Main Generator Card */}
      <div className="glass-dark rounded-3xl p-10 hover-lift transition-all duration-500">
        {/* Header */}
        <div className="text-center mb-12 slide-in-up">
          <div className="relative inline-block mb-6">
            <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center mx-auto pulse-glow">
              <Brain className="h-12 w-12 text-white" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
              <span className="text-sm font-bold text-white">AI</span>
            </div>
          </div>
          <h2 className="text-5xl font-black text-white mb-4 drop-shadow-2xl">
            <span className="gradient-text">AI Music Generator</span>
          </h2>
          <p className="text-xl text-white max-w-2xl mx-auto drop-shadow-lg">
            Describe your musical vision and watch our AI create unique, professional-quality tracks in seconds
          </p>
        </div>

        {/* Input Section */}
        <div className="space-y-8 mb-12">
          <div className="slide-in-up" style={{ animationDelay: '0.2s' }}>
            <label htmlFor="prompt" className="block text-lg font-bold text-white mb-4 drop-shadow-lg">
              <span className="flex items-center">
                <Music className="h-6 w-6 mr-2 text-purple-400" />
                Music Prompt
              </span>
            </label>
            <div className="relative">
              <textarea
                id="prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe the music you want to generate... (e.g., 'epic orchestral soundtrack with choir')"
                className="w-full px-6 py-6 bg-black/20 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-gray-400 resize-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-lg leading-relaxed"
                rows={4}
              />
              <div className="absolute top-4 right-4 text-gray-400 text-sm">
                {prompt.length}/500
              </div>
            </div>
          </div>

          {/* Quick Suggestions */}
          <div className="slide-in-up" style={{ animationDelay: '0.4s' }}>
            <p className="text-lg font-bold text-white mb-4 flex items-center drop-shadow-lg">
              <Sparkles className="h-5 w-5 mr-2 text-yellow-400" />
              Quick Suggestions
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {promptSuggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => setPrompt(suggestion)}
                  className="group p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:bg-white/10 hover:border-purple-400/50 transition-all duration-300 text-left"
                >
                  <p className="text-gray-300 group-hover:text-white transition-colors duration-300">
                    {suggestion}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <div className="slide-in-up" style={{ animationDelay: '0.6s' }}>
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="group relative w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-6 px-8 rounded-2xl font-bold text-xl hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10 flex items-center justify-center space-x-3">
                {isGenerating ? (
                  <>
                    <Loader2 className="h-6 w-6 animate-spin" />
                    <span>Generating Music...</span>
                  </>
                ) : (
                  <>
                    <Brain className="h-6 w-6" />
                    <span>Generate Music</span>
                    <Sparkles className="h-5 w-5" />
                  </>
                )}
              </div>
            </button>
          </div>
        </div>

        {/* Generated Track Display */}
        {generatedTrack && (
          <div className="slide-in-up glass rounded-2xl p-8 border border-purple-500/20">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white flex items-center">
                <Zap className="h-6 w-6 mr-3 text-yellow-400" />
                Generated Track
              </h3>
              <div className="flex items-center space-x-2">
                <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-3 py-1 rounded-full text-sm font-bold">
                  AI Generated
                </span>
                <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  Demo
                </span>
              </div>
            </div>
            
            {/* Audio Player */}
            <div className="mb-8">
              <AudioPlayer 
                src={generatedTrack.audioUrl} 
                title={generatedTrack.title}
                isDemo={true}
              />
            </div>
            
            {/* Track Details */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <div className="text-center p-4 bg-white/5 rounded-xl">
                <div className="text-2xl font-bold text-purple-400 mb-1">{generatedTrack.genre}</div>
                <div className="text-sm text-gray-400">Genre</div>
              </div>
              <div className="text-center p-4 bg-white/5 rounded-xl">
                <div className="text-2xl font-bold text-blue-400 mb-1">
                  {Math.floor(generatedTrack.duration / 60)}:{(generatedTrack.duration % 60).toString().padStart(2, '0')}
                </div>
                <div className="text-sm text-gray-400">Duration</div>
              </div>
              <div className="text-center p-4 bg-white/5 rounded-xl">
                <div className="text-2xl font-bold text-green-400 mb-1">
                  {generatedTrack.price} {generatedTrack.currency}
                </div>
                <div className="text-sm text-gray-400">Price</div>
              </div>
              <div className="text-center p-4 bg-white/5 rounded-xl">
                <div className="text-2xl font-bold text-yellow-400 mb-1">Preview</div>
                <div className="text-sm text-gray-400">Status</div>
              </div>
            </div>
            
            {/* Demo Notice */}
            <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-xl p-6 mb-8">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-xs font-bold text-black">!</span>
                </div>
                <div>
                  <p className="text-yellow-100 font-semibold mb-2">Demo Track Notice</p>
                  <p className="text-yellow-200 text-sm">
                    This is a preview track generated by our AI. Purchase to unlock the full-length version, 
                    download rights, and commercial usage permissions.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Purchase Button */}
            <button 
              onClick={() => onTrackGenerated && onTrackGenerated(generatedTrack)}
              className="group w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 px-8 rounded-2xl font-bold text-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 flex items-center justify-center space-x-3 hover-lift"
            >
              <Download className="h-6 w-6" />
              <span>Purchase This Track</span>
              <span className="text-purple-200 group-hover:translate-x-1 transition-transform duration-300">→</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}