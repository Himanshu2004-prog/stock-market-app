import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, LogOut, Home } from 'lucide-react';

const PortfolioPage = ({ userData, selectedTrades, onLogout }) => {
  const navigate = useNavigate();

  // Prepare data for pie chart
  const categoryData = {
    high: selectedTrades.filter(t => t.category === 'high').length,
    mid: selectedTrades.filter(t => t.category === 'mid').length,
    low: selectedTrades.filter(t => t.category === 'low').length
  };

  const pieData = [
    { name: 'High Risk', value: categoryData.high, color: '#EF4444' },
    { name: 'Mid Risk', value: categoryData.mid, color: '#EAB308' },
    { name: 'Low Risk', value: categoryData.low, color: '#10B981' }
  ].filter(item => item.value > 0);

  // Sample performance data
  const performanceData = [
    { month: 'Jan', value: 4000 },
    { month: 'Feb', value: 4500 },
    { month: 'Mar', value: 4200 },
    { month: 'Apr', value: 5100 },
    { month: 'May', value: 5800 },
    { month: 'Jun', value: 6200 }
  ];

  const totalValue = selectedTrades.reduce((sum, trade) => sum + (trade.price || 0), 0);
  const totalGain = selectedTrades.reduce((sum, trade) => {
    const changePercent = parseFloat(trade.change?.replace(/[^0-9.-]/g, '') || 0);
    return sum + (trade.price * changePercent / 100);
  }, 0);

  const handleLogoutClick = () => {
    onLogout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-purple-900 text-white">
      <nav className="bg-black/30 backdrop-blur-sm p-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-8 h-8 text-purple-400" />
            <span className="text-2xl font-bold">Portfolio Analysis</span>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate('/home')}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors flex items-center"
            >
              <Home className="w-4 h-4 mr-2" />
              Back to Trading
            </button>
            <button
              onClick={handleLogoutClick}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-center">Your Portfolio Overview</h1>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <p className="text-gray-300 mb-2">Total Trades</p>
            <p className="text-3xl font-bold">{selectedTrades.length}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <p className="text-gray-300 mb-2">Portfolio Value</p>
            <p className="text-3xl font-bold">${totalValue.toFixed(2)}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <p className="text-gray-300 mb-2">Today's Gain</p>
            <p className={`text-3xl font-bold ${totalGain >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              ${Math.abs(totalGain).toFixed(2)}
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <p className="text-gray-300 mb-2">Risk Distribution</p>
            <p className="text-3xl font-bold">{pieData.length} Types</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Pie Chart */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <h2 className="text-2xl font-bold mb-6">Risk Distribution</h2>
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-center text-gray-400 py-20">No trades selected yet</p>
            )}
          </div>

          {/* Line Chart */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <h2 className="text-2xl font-bold mb-6">Performance Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="month" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="value" stroke="#8B5CF6" strokeWidth={2} name="Portfolio Value" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Trade List */}
        <div className="mt-12 bg-white/10 backdrop-blur-sm rounded-xl p-6">
          <h2 className="text-2xl font-bold mb-6">Your Trades</h2>
          {selectedTrades.length > 0 ? (
            <div className="space-y-3">
              {selectedTrades.map((trade) => (
                <div key={trade.id} className="bg-black/30 p-4 rounded-lg flex justify-between items-center">
                  <div className="flex items-center space-x-4">
                    <span className={`px-3 py-1 rounded text-sm font-semibold ${
                      trade.category === 'high' ? 'bg-red-600' :
                      trade.category === 'mid' ? 'bg-yellow-600' : 'bg-green-600'
                    }`}>
                      {trade.category.toUpperCase()}
                    </span>
                    <span className="font-bold text-lg">{trade.name}</span>
                  </div>
                  <div className="flex items-center space-x-6">
                    <span className="text-gray-300">${trade.price}</span>
                    <span className={`font-semibold ${
                      trade.change?.startsWith('+') ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {trade.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-400 py-8">
              No trades in your portfolio yet. Go to the trading page to add some!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PortfolioPage;