import React from 'react';
import MarketCard from './MarketCard';

const MarketGrid = ({ markets, onPredict, userPredictions = {} }) => {
  if (markets.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
          <div className="w-8 h-8 border-2 border-subtle border-t-accent rounded-full animate-spin"></div>
        </div>
        <h3 className="text-lg font-medium text-text mb-2">No markets yet</h3>
        <p className="text-subtle">Create the first prediction market for your community!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      {markets.map((market) => (
        <MarketCard
          key={market.id}
          market={market}
          onPredict={onPredict}
          userPrediction={userPredictions[market.id]}
        />
      ))}
    </div>
  );
};

export default MarketGrid;