'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Area, AreaChart } from 'recharts';
import { TrendingUp, Music, Coins, Download, Zap, Users, BarChart3, Sparkles, ExternalLink } from 'lucide-react';
import { MOCK_DASHBOARD_STATS, MOCK_TRANSACTIONS } from '@/lib/mockData';

const COLORS = ['#8b5cf6', '#ec4899', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

export default function DashboardStats() {
  const stats = MOCK_DASHBOARD_STATS;
  
  const chartData = [
    { name: 'ArtistCoin', purchases: stats.artistCoinPurchases, revenue: stats.totalRevenue.artistCoin },
    { name: 'Solana', purchases: stats.solanaPurchases, revenue: stats.totalRevenue.sol * 100 }, // Convert SOL to comparable scale
  ];

  const pieData = [
    { name: 'ArtistCoin Purchases', value: stats.artistCoinPurchases, color: '#8b5cf6' },
    { name: 'Solana Purchases', value: stats.solanaPurchases, color: '#06b6d4' },
  ];

  const revenueData = [
    { month: 'Jan', artistCoin: 120, sol: 0.8 },
    { month: 'Feb', artistCoin: 200, sol: 1.2 },
    { month: 'Mar', artistCoin: 300, sol: 1.5 },
    { month: 'Apr', artistCoin: 400, sol: 1.8 },
    { month: 'May', artistCoin: 500, sol: 2.1 },
    { month: 'Jun', artistCoin: 600, sol: 2.4 },
  ];

  const recentTransactions = MOCK_TRANSACTIONS.slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="group glass-dark rounded-2xl p-6 hover-lift transition-all duration-300 border border-purple-500/20 hover:border-purple-500/40">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-semibold text-gray-400 mb-1">Total Tracks Generated</p>
              <p className="text-4xl font-black text-white">{stats.totalTracksGenerated}</p>
            </div>
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 pulse-glow">
              <Music className="h-8 w-8 text-white" />
            </div>
          </div>
          <div className="flex items-center text-green-400 text-sm font-semibold">
            <TrendingUp className="h-4 w-4 mr-2" />
            <span>+12% from last month</span>
          </div>
        </div>

        <div className="group glass-dark rounded-2xl p-6 hover-lift transition-all duration-300 border border-green-500/20 hover:border-green-500/40">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-semibold text-gray-400 mb-1">Total Purchases</p>
              <p className="text-4xl font-black text-white">{stats.totalPurchases}</p>
            </div>
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 pulse-glow">
              <Download className="h-8 w-8 text-white" />
            </div>
          </div>
          <div className="flex items-center text-green-400 text-sm font-semibold">
            <TrendingUp className="h-4 w-4 mr-2" />
            <span>+8% from last month</span>
          </div>
        </div>

        <div className="group glass-dark rounded-2xl p-6 hover-lift transition-all duration-300 border border-purple-500/20 hover:border-purple-500/40">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-semibold text-gray-400 mb-1">ArtistCoin Balance</p>
              <p className="text-4xl font-black text-white">{stats.artistCoinBalance.toLocaleString()}</p>
            </div>
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 pulse-glow">
              <Coins className="h-8 w-8 text-white" />
            </div>
          </div>
          <div className="flex items-center text-green-400 text-sm font-semibold">
            <TrendingUp className="h-4 w-4 mr-2" />
            <span>+{stats.totalRevenue.artistCoin} this month</span>
          </div>
        </div>

        <div className="group glass-dark rounded-2xl p-6 hover-lift transition-all duration-300 border border-blue-500/20 hover:border-blue-500/40">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-semibold text-gray-400 mb-1">SOL Revenue</p>
              <p className="text-4xl font-black text-white">{stats.totalRevenue.sol}</p>
            </div>
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 pulse-glow">
              <Zap className="h-8 w-8 text-white" />
            </div>
          </div>
          <div className="flex items-center text-green-400 text-sm font-semibold">
            <TrendingUp className="h-4 w-4 mr-2" />
            <span>+0.3 SOL this month</span>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Purchase Distribution */}
        <div className="glass-dark rounded-2xl p-8 hover-lift transition-all duration-300">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mr-4">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white">Purchase Distribution</h3>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '12px',
                    color: 'white'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue Trend */}
        <div className="glass-dark rounded-2xl p-8 hover-lift transition-all duration-300">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mr-4">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white">Revenue Trend</h3>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorArtistCoin" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="colorSol" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                <XAxis dataKey="month" stroke="rgba(255, 255, 255, 0.6)" />
                <YAxis stroke="rgba(255, 255, 255, 0.6)" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '12px',
                    color: 'white'
                  }}
                />
                <Area type="monotone" dataKey="artistCoin" stackId="1" stroke="#8b5cf6" fill="url(#colorArtistCoin)" />
                <Area type="monotone" dataKey="sol" stackId="2" stroke="#06b6d4" fill="url(#colorSol)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="glass-dark rounded-2xl p-8 hover-lift transition-all duration-300">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mr-4">
              <Users className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white">Recent Transactions</h3>
          </div>
          <button className="group glass px-4 py-2 rounded-xl text-white font-semibold hover:bg-white/10 transition-all duration-300 hover-lift">
            View All
            <ExternalLink className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-400 uppercase tracking-wider">
                  Type
                </th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-400 uppercase tracking-wider">
                  Amount
                </th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-400 uppercase tracking-wider">
                  Currency
                </th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-400 uppercase tracking-wider">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {recentTransactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-white/5 transition-colors duration-200">
                  <td className="py-4 px-6">
                    <div className="flex items-center">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 ${
                        transaction.type === 'purchase' 
                          ? 'bg-gradient-to-r from-green-500 to-emerald-500' 
                          : 'bg-gradient-to-r from-purple-500 to-pink-500'
                      }`}>
                        {transaction.type === 'purchase' ? (
                          <Download className="h-4 w-4 text-white" />
                        ) : (
                          <Music className="h-4 w-4 text-white" />
                        )}
                      </div>
                      <span className="text-white font-semibold">
                        {transaction.type === 'purchase' ? 'Track Purchase' : 'Music Generation'}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-white font-bold text-lg">{transaction.amount}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                      transaction.currency === 'SOL' 
                        ? 'bg-blue-500/20 text-blue-400' 
                        : 'bg-purple-500/20 text-purple-400'
                    }`}>
                      {transaction.currency}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${
                      transaction.status === 'completed' 
                        ? 'bg-green-500/20 text-green-400'
                        : transaction.status === 'pending'
                        ? 'bg-yellow-500/20 text-yellow-400'
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      <div className={`w-2 h-2 rounded-full mr-2 ${
                        transaction.status === 'completed' ? 'bg-green-400' : 
                        transaction.status === 'pending' ? 'bg-yellow-400' : 'bg-red-400'
                      }`}></div>
                      {transaction.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-gray-400">
                      {transaction.timestamp.toLocaleDateString()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}