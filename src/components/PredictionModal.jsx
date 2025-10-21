import React, { useState } from 'react';
import { X } from 'lucide-react';
import FrameButton from './FrameButton';
import { usePaymentContext } from '../hooks/usePaymentContext';

const PredictionModal = ({ market, isOpen, onClose, onConfirm }) => {
  const [selectedOption, setSelectedOption] = useState('');
  const [isPaying, setIsPaying] = useState(false);
  const { createPredictionPayment } = usePaymentContext();

  if (!isOpen || !market) return null;

  const handlePredict = async () => {
    if (!selectedOption) return;

    try {
      setIsPaying(true);
      await createPredictionPayment(`$${market.entryFee}`);
      
      // Simulate prediction creation
      const prediction = {
        marketId: market.id,
        predictedOption: selectedOption,
        stakedAmount: market.entryFee,
        timestamp: new Date().toISOString()
      };

      onConfirm(prediction);
      onClose();
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsPaying(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-xl p-4 sm:p-6 w-full max-w-md border border-subtle/20">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg sm:text-xl font-semibold text-text">Make Prediction</h2>
          <button 
            onClick={onClose}
            className="text-subtle hover:text-text transition-colors p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Question */}
        <div className="mb-6">
          <h3 className="text-base sm:text-lg font-medium text-text mb-2">{market.question}</h3>
          <p className="text-sm text-subtle">Entry Fee: ${market.entryFee}</p>
        </div>

        {/* Options */}
        <div className="space-y-2 mb-6">
          {market.options.map((option, index) => (
            <label 
              key={index}
              className={`block p-3 rounded-lg border cursor-pointer transition-all ${
                selectedOption === option 
                  ? 'border-accent bg-accent/10' 
                  : 'border-subtle/30 hover:border-subtle/50'
              }`}
            >
              <input
                type="radio"
                name="prediction"
                value={option}
                checked={selectedOption === option}
                onChange={(e) => setSelectedOption(e.target.value)}
                className="sr-only"
              />
              <span className="text-sm sm:text-base text-text">{option}</span>
            </label>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <FrameButton 
            variant="secondary" 
            onClick={onClose}
            className="flex-1"
          >
            Cancel
          </FrameButton>
          <FrameButton 
            variant="primary" 
            onClick={handlePredict}
            disabled={!selectedOption || isPaying}
            className="flex-1"
          >
            {isPaying ? 'Processing...' : `Pay & Predict ($${market.entryFee})`}
          </FrameButton>
        </div>
      </div>
    </div>
  );
};

export default PredictionModal;