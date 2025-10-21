import React from 'react';
import { Clock, Users, DollarSign } from 'lucide-react';
import { format } from 'date-fns';
import FrameButton from './FrameButton';

const MarketCard = ({ market, onPredict, userPrediction }) => {
  const { 
    id,
    question, 
    options, 
    entryFee, 
    closingTime, 
    status, 
    totalPredictions = 0,
    creator 
  } = market;

  const isOpen = status === 'Open' && new Date() < new Date(closingTime);
  const isClosed = status === 'Closed' || new Date() >= new Date(closingTime);
  const isResolved = status === 'Resolved';

  const statusColors = {
    Open: 'text-accent',
    Closed: 'text-yellow-400',
    Resolved: 'text-subtle'
  };

  return (
    <div className="bg-surface rounded-xl p-4 sm:p-6 border border-subtle/20 w-full max-w-md mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
        <span className={`text-xs sm:text-sm font-medium ${statusColors[status]}`}>
          {status}
        </span>
        <div className="flex items-center gap-1 text-subtle text-xs sm:text-sm">
          <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
          {format(new Date(closingTime), 'MMM d, HH:mm')}
        </div>
      </div>

      {/* Question */}
      <h3 className="text-base sm:text-lg font-semibold text-text mb-4 leading-snug">
        {question}
      </h3>

      {/* Options */}
      <div className="space-y-2 mb-4">
        {options.map((option, index) => (
          <div 
            key={index}
            className={`p-3 rounded-lg border transition-all ${
              userPrediction === option 
                ? 'border-accent bg-accent/10' 
                : 'border-subtle/30 bg-surface hover:bg-subtle/10'
            }`}
          >
            <span className="text-sm sm:text-base text-text">{option}</span>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 text-xs sm:text-sm text-subtle mb-4">
        <div className="flex items-center gap-1">
          <DollarSign className="w-3 h-3 sm:w-4 sm:h-4" />
          <span>${entryFee} to predict</span>
        </div>
        <div className="flex items-center gap-1">
          <Users className="w-3 h-3 sm:w-4 sm:h-4" />
          <span>{totalPredictions} predictions</span>
        </div>
      </div>

      {/* Action Button */}
      {isOpen && !userPrediction && (
        <FrameButton 
          variant="primary" 
          onClick={() => onPredict(market)}
          className="w-full"
        >
          Make Prediction (${entryFee})
        </FrameButton>
      )}

      {userPrediction && (
        <div className="text-center text-accent text-sm">
          You predicted: {userPrediction}
        </div>
      )}

      {isClosed && !isResolved && (
        <div className="text-center text-yellow-400 text-sm">
          Market closed - awaiting resolution
        </div>
      )}

      {isResolved && (
        <div className="text-center text-subtle text-sm">
          Market resolved
        </div>
      )}

      {/* Creator */}
      <div className="mt-3 pt-3 border-t border-subtle/20">
        <span className="text-xs text-subtle">by @{creator?.username || 'anonymous'}</span>
      </div>
    </div>
  );
};

export default MarketCard;