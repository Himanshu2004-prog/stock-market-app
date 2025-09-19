import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, TrendingDown, Activity, LogOut, ArrowRight } from 'lucide-react';

const HomePage = ({ userData, selectedTrades, onTradeSelect, onLogout }) => {
  const navigate = useNavigate();
  const [openDropdown, setOpenDropdown] = useState(null);

  const tradingOptions = {
    high: [
      { name: 'AAPL', price: 182.52, change: '+2.3%' },
      { name: 'GOOGL', price: 142.87, change: '+1.8%' },
      { name: 'MSFT', price: 378.91, change: '+3.1%' },
      { name: 'AMZN', price: 178.35, change: '+2.9%' }
    ],
    mid: [
      { name: 'UBER', price: 62.18, change: '+1.2%' },
      { name: 'SNAP', price: 11.92, change: '-0.8%' },
      { name: 'PINS', price: 28.73, change: '+0.5%' },
      { name: 'SQ', price: 75.42, change: '+1.5%' }
    ],
    low: [
      { name: 'F', price: 11.28, change: '-0.3%' },
      { name: 'BAC', price: 35.62, change: '+0.2%' },
      { name: 'WFC', price: 58.91, change: '-0.1%' },
      { name: 'T', price: 21.87, change: '+0.4%' }
    ]
  };

  const toggleDropdown = (category) => {
    setOpenDropdown(openDropdown === category ? null : category);
  };

  const selectTrade = (category, trade) => {
    onTradeSelect(category, trade);
    alert(`Added ${trade.name} to your portfolio!`);
  };

  const handleLogoutClick = () => {
    onLogout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-blue-900 text-white">
      <nav className="bg-black/30 backdrop-blur-sm p-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-8 h-8 text-blue-400" />
            <span className="text-2xl font-bold">StockTrade Pro</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-gray-300">Welcome, {userData?.name}</span>
            <button
              onClick={() => navigate('/portfolio')}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
            >
              View Portfolio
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
        <h1 className="text-4xl font-bold mb-8 text-center">Choose Your Trading Strategy</h1>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* High Risk Trading */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">High Risk</h2>
              <TrendingUp className="w-8 h-8 text-red-400" />
            </div>
            <p className="text-gray-300 mb-4">High volatility stocks with potential for significant gains</p>
            <button
              onClick={() => toggleDropdown('high')}
              className="w-full py-3 bg-red-600 hover:bg-red-700 rounded-lg font-semibold transition-colors flex items-center justify-center"
            >
              View Stocks
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
            
            {openDropdown === 'high' && (
              <div className="mt-4 space-y-2 animate-fade-in">
                {tradingOptions.high.map((trade, idx) => (
                  <div key={idx} className="bg-black/30 p-3 rounded-lg flex justify-between items-center">
                    <div>
                      <span className="font-bold">{trade.name}</span>
                      <span className="text-gray-400 ml-2">${trade.price}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`text-sm ${trade.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                        {trade.change}
                      </span>
                      <button
                        onClick={() => selectTrade('high', trade)}
                        className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-sm"
                      >
                        Trade
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Mid Risk Trading */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Mid Risk</h2>
              <Activity className="w-8 h-8 text-yellow-400" />
            </div>
            <p className="text-gray-300 mb-4">Balanced approach with moderate risk and returns</p>
            <button
              onClick={() => toggleDropdown('mid')}
              className="w-full py-3 bg-yellow-600 hover:bg-yellow-700 rounded-lg font-semibold transition-colors flex items-center justify-center"
            >
              View Stocks
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
            
            {openDropdown === 'mid' && (
              <div className="mt-4 space-y-2 animate-fade-in">
                {tradingOptions.mid.map((trade, idx) => (
                  <div key={idx} className="bg-black/30 p-3 rounded-lg flex justify-between items-center">
                    <div>
                      <span className="font-bold">{trade.name}</span>
                      <span className="text-gray-400 ml-2">${trade.price}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`text-sm ${trade.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                        {trade.change}
                      </span>
                      <button
                        onClick={() => selectTrade('mid', trade)}
                        className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-sm"
                      >
                        Trade
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Low Risk Trading */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Low Risk</h2>
              <TrendingDown className="w-8 h-8 text-green-400" />
            </div>
            <p className="text-gray-300 mb-4">Stable stocks with consistent, predictable returns</p>
            <button
              onClick={() => toggleDropdown('low')}
              className="w-full py-3 bg-green-600 hover:bg-green-700 rounded-lg font-semibold transition-colors flex items-center justify-center"
            >
              View Stocks
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
            
            {openDropdown === 'low' && (
              <div className="mt-4 space-y-2 animate-fade-in">
                {tradingOptions.low.map((trade, idx) => (
                  <div key={idx} className="bg-black/30 p-3 rounded-lg flex justify-between items-center">
                    <div>
                      <span className="font-bold">{trade.name}</span>
                      <span className="text-gray-400 ml-2">${trade.price}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`text-sm ${trade.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                        {trade.change}
                      </span>
                      <button
                        onClick={() => selectTrade('low', trade)}
                        className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-sm"
                      >
                        Trade
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-300 mb-4">Selected Trades: {selectedTrades.length}</p>
          {selectedTrades.length > 0 && (
            <button
              onClick={() => navigate('/portfolio')}
              className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold transition-colors"
            >
              View Portfolio Analysis
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
