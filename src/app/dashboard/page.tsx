import DashboardStats from '@/components/DashboardStats';
import { BarChart3, Download, Settings, ExternalLink, TrendingUp, Music, Coins, Users, Zap, Sparkles, Brain } from 'lucide-react';
import RealStockPhotos from '@/components/RealStockPhotos';

export default function DashboardPage() {
  return (
    <>
      {/* Animated Background */}
      <div className="animated-bg"></div>
      
      {/* Real Stock Photos */}
      <RealStockPhotos />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        {/* Header */}
        <div className="text-center py-16 slide-in-up">
          <div className="relative inline-block mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center mx-auto pulse-glow">
              <BarChart3 className="h-10 w-10 text-white" />
            </div>
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-white">AI</span>
            </div>
          </div>
          <h1 className="text-6xl font-black text-white mb-4">
            <span className="gradient-text">Artist Dashboard</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Track your AI music generation performance and blockchain revenue analytics in real-time
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 slide-in-up">
          <button className="group glass hover-lift inline-flex items-center px-8 py-4 text-white font-bold text-lg rounded-2xl transition-all duration-300">
            <Download className="h-6 w-6 mr-3" />
            <span>Export Data</span>
            <ExternalLink className="h-5 w-5 ml-3 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
          
          <button className="group bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover-lift">
            <Settings className="h-6 w-6 mr-3" />
            <span>Settings</span>
            <Sparkles className="h-5 w-5 ml-3" />
          </button>
        </div>

        {/* Demo Notice */}
        <div className="glass rounded-2xl p-6 mb-12 slide-in-up">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mr-4">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-blue-200 font-bold text-lg">Demo Dashboard</p>
              <p className="text-blue-300">
                This dashboard shows simulated data for demonstration purposes. 
                In production, this would connect to real blockchain analytics and AI music generation metrics.
              </p>
            </div>
          </div>
        </div>

        {/* Main Dashboard Content */}
        <DashboardStats />

        {/* Quick Actions */}
        <div className="mt-16 mb-12">
          <div className="glass-dark rounded-3xl p-8 hover-lift transition-all duration-300">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">
              <span className="gradient-text">Quick Actions</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <button className="group p-8 glass rounded-2xl hover:bg-white/10 transition-all duration-300 text-left hover-lift">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Brain className="h-6 w-6 text-white" />
                  </div>
                  <ExternalLink className="h-5 w-5 text-gray-400 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Generate New Track</h3>
                <p className="text-gray-400 leading-relaxed">
                  Create a new AI-generated music track for your fans using advanced machine learning algorithms.
                </p>
              </button>
              
              <button className="group p-8 glass rounded-2xl hover:bg-white/10 transition-all duration-300 text-left hover-lift">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                  <ExternalLink className="h-5 w-5 text-gray-400 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Withdraw Earnings</h3>
                <p className="text-gray-400 leading-relaxed">
                  Transfer your blockchain earnings to your personal wallet with instant settlement.
                </p>
              </button>
              
              <button className="group p-8 glass rounded-2xl hover:bg-white/10 transition-all duration-300 text-left hover-lift">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Coins className="h-6 w-6 text-white" />
                  </div>
                  <ExternalLink className="h-5 w-5 text-gray-400 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Token Settings</h3>
                <p className="text-gray-400 leading-relaxed">
                  Manage your ArtistCoin token parameters, distribution, and community governance.
                </p>
              </button>
            </div>
          </div>
        </div>

        {/* Artist Benefits */}
        <div className="py-16">
          <div className="glass rounded-3xl p-12 hover-lift transition-all duration-300">
            <h2 className="text-4xl font-black text-white mb-12 text-center">
              <span className="gradient-text">Artist Benefits</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="group">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Direct Revenue</h3>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed mb-4">
                  Receive payments directly through blockchain transactions without intermediaries. 
                  Keep more of your earnings with transparent, automated payments and instant settlements.
                </p>
                <div className="flex items-center text-purple-400 font-semibold">
                  <Zap className="h-4 w-4 mr-2" />
                  <span>100% Artist Revenue</span>
                </div>
              </div>
              
              <div className="group">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Fan Engagement</h3>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed mb-4">
                  Build stronger relationships with fans through token-based communities. 
                  Offer exclusive content, voting rights, and special access to token holders.
                </p>
                <div className="flex items-center text-blue-400 font-semibold">
                  <Coins className="h-4 w-4 mr-2" />
                  <span>Community-Driven</span>
                </div>
              </div>
              
              <div className="group">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                    <Brain className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">AI Music Creation</h3>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed mb-4">
                  Generate unlimited music variations based on your style. 
                  Let fans create personalized tracks while maintaining your artistic brand and identity.
                </p>
                <div className="flex items-center text-green-400 font-semibold">
                  <Sparkles className="h-4 w-4 mr-2" />
                  <span>Unlimited Generation</span>
                </div>
              </div>
              
              <div className="group">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                    <Music className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Blockchain Ownership</h3>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed mb-4">
                  Provide fans with verifiable ownership of digital music. 
                  Enable secondary markets and create new revenue streams through resale royalties.
                </p>
                <div className="flex items-center text-orange-400 font-semibold">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  <span>Secondary Markets</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}