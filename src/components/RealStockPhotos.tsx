'use client';

export default function RealStockPhotos() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* AI Music Studio - Using Unsplash */}
      <div className="absolute top-20 right-10 w-96 h-64 opacity-20 rounded-3xl overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop&crop=center"
          alt="Music Studio with Mixing Board"
          className="w-full h-full object-cover rounded-3xl"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/60 to-pink-900/60 rounded-3xl flex items-center justify-center">
          <div className="text-center">
            <div className="w-24 h-24 bg-white/30 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
              <span className="text-6xl">🎵</span>
            </div>
            <div className="text-white font-black text-2xl mb-2 drop-shadow-2xl">AI Studio</div>
            <div className="text-white/80 text-lg font-semibold drop-shadow-lg">Music Production</div>
          </div>
        </div>
      </div>

      {/* Blockchain Technology - Using Unsplash */}
      <div className="absolute bottom-20 left-10 w-80 h-80 opacity-15 rounded-3xl overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=800&fit=crop&crop=center"
          alt="Blockchain Network Visualization"
          className="w-full h-full object-cover rounded-3xl"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/60 to-cyan-900/60 rounded-3xl flex items-center justify-center">
          <div className="text-center">
            <div className="w-28 h-28 bg-white/30 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
              <span className="text-7xl">⛓️</span>
            </div>
            <div className="text-white font-black text-2xl mb-2 drop-shadow-2xl">Blockchain</div>
            <div className="text-white/80 text-lg font-semibold drop-shadow-lg">Network</div>
          </div>
        </div>
      </div>

      {/* Music Equalizer - Using Unsplash */}
      <div className="absolute top-1/2 left-1/4 w-80 h-40 opacity-25 rounded-2xl overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=800&h=400&fit=crop&crop=center"
          alt="Music Equalizer and Audio Equipment"
          className="w-full h-full object-cover rounded-2xl"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/60 to-emerald-900/60 rounded-2xl flex items-center justify-center">
          <div className="flex items-end space-x-2">
            {[...Array(25)].map((_, i) => (
              <div
                key={i}
                className="w-2 bg-gradient-to-t from-green-400 to-emerald-400 rounded-t-sm animate-pulse shadow-lg"
                style={{
                  height: `${20 + Math.random() * 60}px`,
                  animationDelay: `${i * 0.1}s`
                }}
              />
            ))}
          </div>
        </div>
        <div className="absolute top-2 left-2 text-white/60 text-xs font-bold">EQ</div>
      </div>

      {/* AI Technology - Using Unsplash */}
      <div className="absolute top-32 left-1/3 w-72 h-72 opacity-30 rounded-3xl overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=800&fit=crop&crop=center"
          alt="AI Technology and Neural Networks"
          className="w-full h-full object-cover rounded-3xl"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-orange-900/60 to-red-900/60 rounded-3xl flex items-center justify-center">
          <div className="text-center">
            <div className="w-28 h-28 bg-white/30 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
              <span className="text-7xl">🧠</span>
            </div>
            <div className="text-white font-black text-2xl mb-2 drop-shadow-2xl">AI Music</div>
            <div className="text-white/80 text-lg font-semibold drop-shadow-lg">Generation</div>
          </div>
        </div>
      </div>

      {/* Cryptocurrency - Using Unsplash */}
      <div className="absolute bottom-32 right-1/4 w-64 h-64 opacity-25 rounded-3xl overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&h=800&fit=crop&crop=center"
          alt="Cryptocurrency and Digital Money"
          className="w-full h-full object-cover rounded-3xl"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-900/60 to-orange-900/60 rounded-3xl flex items-center justify-center">
          <div className="text-center">
            <div className="w-24 h-24 bg-white/30 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
              <span className="text-6xl">₿</span>
            </div>
            <div className="text-white font-black text-2xl mb-2 drop-shadow-2xl">Crypto</div>
            <div className="text-white/80 text-lg font-semibold drop-shadow-lg">Payments</div>
          </div>
        </div>
      </div>

      {/* Music Production Equipment - Using Unsplash */}
      <div className="absolute top-1/4 left-10 w-72 h-48 opacity-20 rounded-2xl overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1511379938547-c1f198198788?w=800&h=600&fit=crop&crop=center"
          alt="Music Production Studio Equipment"
          className="w-full h-full object-cover rounded-2xl"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/60 to-purple-900/60 rounded-2xl flex items-center justify-center">
          <div className="text-center">
            <div className="w-20 h-20 bg-white/30 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl">
              <span className="text-4xl">🎛️</span>
            </div>
            <div className="text-white font-black text-xl mb-2 drop-shadow-2xl">Studio</div>
            <div className="text-white/80 text-sm font-semibold drop-shadow-lg">Equipment</div>
          </div>
        </div>
      </div>

      {/* Digital Music Waves - Using Unsplash */}
      <div className="absolute bottom-16 right-10 w-96 h-32 opacity-20 rounded-2xl overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop&crop=center"
          alt="Digital Music and Sound Waves"
          className="w-full h-full object-cover rounded-2xl"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-pink-900/60 to-purple-900/60 rounded-2xl flex items-center justify-center">
          <div className="flex items-center space-x-1">
            {[...Array(40)].map((_, i) => (
              <div
                key={i}
                className="w-1 bg-gradient-to-t from-pink-400 to-purple-400 rounded-full animate-pulse shadow-lg"
                style={{
                  height: `${10 + Math.random() * 50}px`,
                  animationDelay: `${i * 0.05}s`
                }}
              />
            ))}
          </div>
        </div>
        <div className="absolute top-2 left-2 text-white/60 text-xs font-bold">WAVEFORM</div>
      </div>

      {/* AI Neural Network - Using Unsplash */}
      <div className="absolute top-16 left-1/2 w-80 h-80 opacity-15 rounded-3xl overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=800&fit=crop&crop=center"
          alt="AI Neural Network and Data Visualization"
          className="w-full h-full object-cover rounded-3xl"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/60 to-blue-900/60 rounded-3xl flex items-center justify-center">
          <div className="text-center">
            <div className="w-28 h-28 bg-white/30 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
              <span className="text-7xl">🔗</span>
            </div>
            <div className="text-white font-black text-2xl mb-2 drop-shadow-2xl">Neural</div>
            <div className="text-white/80 text-lg font-semibold drop-shadow-lg">Network</div>
          </div>
        </div>
      </div>

      {/* Music Streaming Platform - Using Unsplash */}
      <div className="absolute bottom-16 left-1/3 w-80 h-48 opacity-20 rounded-2xl overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop&crop=center"
          alt="Music Streaming and Digital Platform"
          className="w-full h-full object-cover rounded-2xl"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-teal-900/60 to-green-900/60 rounded-2xl flex items-center justify-center">
          <div className="text-center">
            <div className="w-20 h-20 bg-white/30 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl">
              <span className="text-4xl">📡</span>
            </div>
            <div className="text-white font-black text-xl mb-2 drop-shadow-2xl">Streaming</div>
            <div className="text-white/80 text-sm font-semibold drop-shadow-lg">Platform</div>
          </div>
        </div>
      </div>

      {/* Additional Music Production Photos */}
      <div className="absolute top-60 right-1/5 w-64 h-48 opacity-15 rounded-2xl overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=800&h=600&fit=crop&crop=center"
          alt="Music Production and Recording Studio"
          className="w-full h-full object-cover rounded-2xl"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/60 to-pink-900/60 rounded-2xl flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-white/30 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-2xl">
              <span className="text-3xl">🎧</span>
            </div>
            <div className="text-white font-black text-lg mb-1 drop-shadow-2xl">Recording</div>
            <div className="text-white/80 text-sm font-semibold drop-shadow-lg">Studio</div>
          </div>
        </div>
      </div>

      {/* Blockchain Technology Detail */}
      <div className="absolute bottom-1/3 left-1/5 w-56 h-40 opacity-20 rounded-2xl overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600&fit=crop&crop=center"
          alt="Blockchain Technology and Cryptocurrency"
          className="w-full h-full object-cover rounded-2xl"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/60 to-cyan-900/60 rounded-2xl flex items-center justify-center">
          <div className="text-center">
            <div className="w-14 h-14 bg-white/30 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-2xl">
              <span className="text-2xl">₿</span>
            </div>
            <div className="text-white font-black text-lg mb-1 drop-shadow-2xl">Crypto</div>
            <div className="text-white/80 text-sm font-semibold drop-shadow-lg">Tech</div>
          </div>
        </div>
      </div>

      {/* Floating Elements with Real Backgrounds */}
      <div className="absolute top-40 left-1/4 w-16 h-16 opacity-40 animate-bounce">
        <div className="w-full h-full bg-gradient-to-r from-purple-500/60 to-pink-500/60 rounded-2xl flex items-center justify-center shadow-2xl">
          <span className="text-3xl">♪</span>
        </div>
      </div>

      <div className="absolute top-60 right-1/3 w-12 h-12 opacity-30 animate-bounce" style={{ animationDelay: '1s' }}>
        <div className="w-full h-full bg-gradient-to-r from-blue-500/60 to-cyan-500/60 rounded-xl flex items-center justify-center shadow-2xl">
          <span className="text-2xl">♫</span>
        </div>
      </div>

      <div className="absolute bottom-40 left-1/5 w-18 h-18 opacity-50 animate-bounce" style={{ animationDelay: '2s' }}>
        <div className="w-full h-full bg-gradient-to-r from-green-500/60 to-emerald-500/60 rounded-2xl flex items-center justify-center shadow-2xl">
          <span className="text-3xl">♬</span>
        </div>
      </div>

      {/* Crypto Currency Symbols */}
      <div className="absolute top-1/3 right-1/5 w-20 h-20 opacity-30 animate-pulse">
        <div className="w-full h-full bg-gradient-to-r from-yellow-500/60 to-orange-500/60 rounded-2xl flex items-center justify-center shadow-2xl">
          <span className="text-3xl">₿</span>
        </div>
      </div>

      <div className="absolute bottom-1/4 right-1/3 w-16 h-16 opacity-25 animate-pulse" style={{ animationDelay: '1.5s' }}>
        <div className="w-full h-full bg-gradient-to-r from-blue-500/60 to-cyan-500/60 rounded-xl flex items-center justify-center shadow-2xl">
          <span className="text-2xl">Ξ</span>
        </div>
      </div>
    </div>
  );
}
