'use client';

export default function VisualElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* AI Music Studio Background */}
      <div className="absolute top-20 right-10 w-96 h-64 opacity-15 rounded-3xl overflow-hidden">
        <div className="relative w-full h-full bg-gradient-to-br from-purple-900/60 to-pink-900/60 rounded-3xl border border-purple-500/20">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl flex items-center justify-center">
            <div className="text-center">
              <div className="w-24 h-24 bg-white/30 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
                <span className="text-6xl">🎵</span>
              </div>
              <div className="text-white font-black text-2xl mb-2 drop-shadow-2xl">AI Studio</div>
              <div className="text-white/80 text-lg font-semibold drop-shadow-lg">Music Production</div>
            </div>
          </div>
          {/* Studio Equipment Icons */}
          <div className="absolute top-4 left-4 w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
            <span className="text-lg">🎛️</span>
          </div>
          <div className="absolute top-4 right-4 w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
            <span className="text-lg">🎧</span>
          </div>
          <div className="absolute bottom-4 left-4 w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
            <span className="text-lg">🎤</span>
          </div>
          <div className="absolute bottom-4 right-4 w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
            <span className="text-lg">🎹</span>
          </div>
        </div>
      </div>

      {/* Blockchain Network Visualization */}
      <div className="absolute bottom-20 left-10 w-80 h-80 opacity-20 rounded-3xl overflow-hidden">
        <div className="relative w-full h-full bg-gradient-to-br from-blue-900/60 to-cyan-900/60 rounded-3xl border border-blue-500/20">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-3xl flex items-center justify-center">
            <div className="text-center">
              <div className="w-28 h-28 bg-white/30 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
                <span className="text-7xl">⛓️</span>
              </div>
              <div className="text-white font-black text-2xl mb-2 drop-shadow-2xl">Blockchain</div>
              <div className="text-white/80 text-lg font-semibold drop-shadow-lg">Network</div>
            </div>
          </div>
          {/* Network Nodes */}
          <div className="absolute top-8 left-8 w-6 h-6 bg-green-400/60 rounded-full animate-pulse"></div>
          <div className="absolute top-8 right-8 w-6 h-6 bg-yellow-400/60 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          <div className="absolute bottom-8 left-8 w-6 h-6 bg-red-400/60 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-8 right-8 w-6 h-6 bg-purple-400/60 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        </div>
      </div>

      {/* Music Equalizer Visualization */}
      <div className="absolute top-1/2 left-1/4 w-80 h-40 opacity-25 rounded-2xl overflow-hidden">
        <div className="relative w-full h-full bg-gradient-to-r from-green-900/60 to-emerald-900/60 rounded-2xl border border-green-500/20">
          <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-2xl flex items-center justify-center">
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
      </div>

      {/* AI Brain with Music Notes */}
      <div className="absolute top-32 left-1/3 w-72 h-72 opacity-30 rounded-3xl overflow-hidden">
        <div className="relative w-full h-full bg-gradient-to-br from-orange-900/60 to-red-900/60 rounded-3xl border border-orange-500/20">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-3xl flex items-center justify-center">
            <div className="text-center">
              <div className="w-28 h-28 bg-white/30 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
                <span className="text-7xl">🧠</span>
              </div>
              <div className="text-white font-black text-2xl mb-2 drop-shadow-2xl">AI Music</div>
              <div className="text-white/80 text-lg font-semibold drop-shadow-lg">Generation</div>
            </div>
          </div>
          {/* Floating Music Notes */}
          <div className="absolute top-6 left-6 w-8 h-8 bg-white/30 rounded-full flex items-center justify-center animate-bounce">
            <span className="text-xl">♪</span>
          </div>
          <div className="absolute top-6 right-6 w-8 h-8 bg-white/30 rounded-full flex items-center justify-center animate-bounce" style={{ animationDelay: '0.5s' }}>
            <span className="text-xl">♫</span>
          </div>
          <div className="absolute bottom-6 left-6 w-8 h-8 bg-white/30 rounded-full flex items-center justify-center animate-bounce" style={{ animationDelay: '1s' }}>
            <span className="text-xl">♬</span>
          </div>
          <div className="absolute bottom-6 right-6 w-8 h-8 bg-white/30 rounded-full flex items-center justify-center animate-bounce" style={{ animationDelay: '1.5s' }}>
            <span className="text-xl">♩</span>
          </div>
        </div>
      </div>

      {/* Crypto/Blockchain Elements */}
      <div className="absolute bottom-32 right-1/4 w-64 h-64 opacity-25 rounded-3xl overflow-hidden">
        <div className="relative w-full h-full bg-gradient-to-br from-yellow-900/60 to-orange-900/60 rounded-3xl border border-yellow-500/20">
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-3xl flex items-center justify-center">
            <div className="text-center">
              <div className="w-24 h-24 bg-white/30 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
                <span className="text-6xl">₿</span>
              </div>
              <div className="text-white font-black text-2xl mb-2 drop-shadow-2xl">Crypto</div>
              <div className="text-white/80 text-lg font-semibold drop-shadow-lg">Payments</div>
            </div>
          </div>
          {/* Crypto Symbols */}
          <div className="absolute top-4 left-4 w-6 h-6 bg-white/30 rounded-lg flex items-center justify-center">
            <span className="text-sm">Ξ</span>
          </div>
          <div className="absolute top-4 right-4 w-6 h-6 bg-white/30 rounded-lg flex items-center justify-center">
            <span className="text-sm">◎</span>
          </div>
          <div className="absolute bottom-4 left-4 w-6 h-6 bg-white/30 rounded-lg flex items-center justify-center">
            <span className="text-sm">◉</span>
          </div>
          <div className="absolute bottom-4 right-4 w-6 h-6 bg-white/30 rounded-lg flex items-center justify-center">
            <span className="text-sm">◈</span>
          </div>
        </div>
      </div>

      {/* Music Production Equipment */}
      <div className="absolute top-1/4 left-10 w-72 h-48 opacity-20 rounded-2xl overflow-hidden">
        <div className="relative w-full h-full bg-gradient-to-br from-indigo-900/60 to-purple-900/60 rounded-2xl border border-indigo-500/20">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 bg-white/30 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl">
                <span className="text-4xl">🎛️</span>
              </div>
              <div className="text-white font-black text-xl mb-2 drop-shadow-2xl">Studio</div>
              <div className="text-white/80 text-sm font-semibold drop-shadow-lg">Equipment</div>
            </div>
          </div>
          {/* Equipment Icons */}
          <div className="absolute top-3 left-3 w-6 h-6 bg-white/30 rounded flex items-center justify-center">
            <span className="text-xs">🎧</span>
          </div>
          <div className="absolute top-3 right-3 w-6 h-6 bg-white/30 rounded flex items-center justify-center">
            <span className="text-xs">🎤</span>
          </div>
          <div className="absolute bottom-3 left-3 w-6 h-6 bg-white/30 rounded flex items-center justify-center">
            <span className="text-xs">🎹</span>
          </div>
          <div className="absolute bottom-3 right-3 w-6 h-6 bg-white/30 rounded flex items-center justify-center">
            <span className="text-xs">🎸</span>
          </div>
        </div>
      </div>

      {/* Digital Music Waves */}
      <div className="absolute bottom-16 right-10 w-96 h-32 opacity-20 rounded-2xl overflow-hidden">
        <div className="relative w-full h-full bg-gradient-to-r from-pink-900/60 to-purple-900/60 rounded-2xl border border-pink-500/20">
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center">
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
      </div>

      {/* AI Neural Network Pattern */}
      <div className="absolute top-16 left-1/2 w-80 h-80 opacity-15 rounded-3xl overflow-hidden">
        <div className="relative w-full h-full bg-gradient-to-br from-cyan-900/60 to-blue-900/60 rounded-3xl border border-cyan-500/20">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-3xl flex items-center justify-center">
            <div className="text-center">
              <div className="w-28 h-28 bg-white/30 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
                <span className="text-7xl">🔗</span>
              </div>
              <div className="text-white font-black text-2xl mb-2 drop-shadow-2xl">Neural</div>
              <div className="text-white/80 text-lg font-semibold drop-shadow-lg">Network</div>
            </div>
          </div>
          {/* Network Connections */}
          <div className="absolute top-8 left-8 w-4 h-4 bg-cyan-400/60 rounded-full animate-ping"></div>
          <div className="absolute top-8 right-8 w-4 h-4 bg-blue-400/60 rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
          <div className="absolute bottom-8 left-8 w-4 h-4 bg-green-400/60 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-8 right-8 w-4 h-4 bg-purple-400/60 rounded-full animate-ping" style={{ animationDelay: '1.5s' }}></div>
        </div>
      </div>

      {/* Music Streaming Platform */}
      <div className="absolute bottom-16 left-1/3 w-80 h-48 opacity-20 rounded-2xl overflow-hidden">
        <div className="relative w-full h-full bg-gradient-to-br from-teal-900/60 to-green-900/60 rounded-2xl border border-teal-500/20">
          <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 to-green-500/20 rounded-2xl flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 bg-white/30 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl">
                <span className="text-4xl">📡</span>
              </div>
              <div className="text-white font-black text-xl mb-2 drop-shadow-2xl">Streaming</div>
              <div className="text-white/80 text-sm font-semibold drop-shadow-lg">Platform</div>
            </div>
          </div>
          {/* Streaming Icons */}
          <div className="absolute top-3 left-3 w-6 h-6 bg-white/30 rounded flex items-center justify-center">
            <span className="text-xs">📻</span>
          </div>
          <div className="absolute top-3 right-3 w-6 h-6 bg-white/30 rounded flex items-center justify-center">
            <span className="text-xs">🎵</span>
          </div>
          <div className="absolute bottom-3 left-3 w-6 h-6 bg-white/30 rounded flex items-center justify-center">
            <span className="text-xs">🎶</span>
          </div>
          <div className="absolute bottom-3 right-3 w-6 h-6 bg-white/30 rounded flex items-center justify-center">
            <span className="text-xs">🎼</span>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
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
