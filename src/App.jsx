import React, { useState } from 'react';
import Header from './components/Header';
import MarketGrid from './components/MarketGrid';
import Leaderboard from './components/Leaderboard';
import CreateMarketModal from './components/CreateMarketModal';
import PredictionModal from './components/PredictionModal';

function App() {
  const [markets, setMarkets] = useState([
    {
      id: '1',
      question: 'Will Bitcoin reach $100,000 by end of 2024?',
      options: ['Yes', 'No'],
      entryFee: 0.10,
      closingTime: '2024-12-31T23:59:59',
      status: 'Open',
      totalPredictions: 24,
      creator: { username: 'crypto_insider' }
    },
    {
      id: '2',
      question: 'Which team will win the next major tournament?',
      options: ['Team Alpha', 'Team Beta', 'Team Gamma'],
      entryFee: 0.05,
      closingTime: '2024-12-15T18:00:00',
      status: 'Open',
      totalPredictions: 12,
      creator: { username: 'esports_fan' }
    },
    {
      id: '3',
      question: 'Will the Fed cut interest rates in the next meeting?',
      options: ['Cut by 0.25%', 'Cut by 0.5%', 'No change', 'Increase'],
      entryFee: 0.15,
      closingTime: '2024-11-30T14:00:00',
      status: 'Closed',
      totalPredictions: 8,
      creator: { username: 'fed_watcher' }
    }
  ]);

  const [userPredictions, setUserPredictions] = useState({});
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showPredictionModal, setShowPredictionModal] = useState(false);
  const [selectedMarket, setSelectedMarket] = useState(null);

  const handleCreateMarket = (newMarket) => {
    setMarkets([newMarket, ...markets]);
  };

  const handlePredict = (market) => {
    setSelectedMarket(market);
    setShowPredictionModal(true);
  };

  const handleConfirmPrediction = (prediction) => {
    setUserPredictions({
      ...userPredictions,
      [prediction.marketId]: prediction.predictedOption
    });

    // Update market prediction count
    setMarkets(markets.map(market => 
      market.id === prediction.marketId 
        ? { ...market, totalPredictions: market.totalPredictions + 1 }
        : market
    ));
  };

  return (
    <div className="min-h-screen bg-bg">
      <Header onCreateMarket={() => setShowCreateModal(true)} />
      
      <main className="max-w-6xl mx-auto px-4 py-6 sm:px-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Markets */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-text mb-2">Active Markets</h2>
              <p className="text-subtle">Make predictions and earn rewards</p>
            </div>
            
            <MarketGrid 
              markets={markets}
              onPredict={handlePredict}
              userPredictions={userPredictions}
            />
          </div>
          
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Leaderboard />
          </div>
        </div>
      </main>

      {/* Modals */}
      <CreateMarketModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onConfirm={handleCreateMarket}
      />

      <PredictionModal
        market={selectedMarket}
        isOpen={showPredictionModal}
        onClose={() => {
          setShowPredictionModal(false);
          setSelectedMarket(null);
        }}
        onConfirm={handleConfirmPrediction}
      />
    </div>
  );
}

export default App;