import React, { useState } from 'react';
import { X, Plus, Minus } from 'lucide-react';
import FrameButton from './FrameButton';

const CreateMarketModal = ({ isOpen, onClose, onConfirm }) => {
  const [formData, setFormData] = useState({
    question: '',
    options: ['', ''],
    entryFee: '0.05',
    closingTime: ''
  });

  if (!isOpen) return null;

  const addOption = () => {
    if (formData.options.length < 5) {
      setFormData({
        ...formData,
        options: [...formData.options, '']
      });
    }
  };

  const removeOption = (index) => {
    if (formData.options.length > 2) {
      setFormData({
        ...formData,
        options: formData.options.filter((_, i) => i !== index)
      });
    }
  };

  const updateOption = (index, value) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData({
      ...formData,
      options: newOptions
    });
  };

  const handleSubmit = () => {
    if (!formData.question || formData.options.some(opt => !opt) || !formData.closingTime) {
      alert('Please fill in all fields');
      return;
    }

    const market = {
      id: Date.now().toString(),
      ...formData,
      entryFee: parseFloat(formData.entryFee),
      status: 'Open',
      totalPredictions: 0,
      creator: { username: 'creator' }
    };

    onConfirm(market);
    onClose();
    
    // Reset form
    setFormData({
      question: '',
      options: ['', ''],
      entryFee: '0.05',
      closingTime: ''
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-xl p-4 sm:p-6 w-full max-w-md border border-subtle/20 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg sm:text-xl font-semibold text-text">Create Market</h2>
          <button 
            onClick={onClose}
            className="text-subtle hover:text-text transition-colors p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <div className="space-y-4">
          {/* Question */}
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Market Question
            </label>
            <textarea
              value={formData.question}
              onChange={(e) => setFormData({...formData, question: e.target.value})}
              placeholder="e.g., Will Bitcoin reach $100k by end of 2024?"
              className="w-full p-3 bg-bg border border-subtle/30 rounded-lg text-text placeholder-subtle focus:border-accent focus:outline-none resize-none"
              rows="3"
            />
          </div>

          {/* Options */}
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Prediction Options
            </label>
            <div className="space-y-2">
              {formData.options.map((option, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={option}
                    onChange={(e) => updateOption(index, e.target.value)}
                    placeholder={`Option ${index + 1}`}
                    className="flex-1 p-3 bg-bg border border-subtle/30 rounded-lg text-text placeholder-subtle focus:border-accent focus:outline-none"
                  />
                  {formData.options.length > 2 && (
                    <button
                      onClick={() => removeOption(index)}
                      className="text-subtle hover:text-red-400 transition-colors p-2"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
              {formData.options.length < 5 && (
                <button
                  onClick={addOption}
                  className="flex items-center gap-2 text-accent hover:text-accent/80 transition-colors text-sm"
                >
                  <Plus className="w-4 h-4" />
                  Add Option
                </button>
              )}
            </div>
          </div>

          {/* Entry Fee */}
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Entry Fee (USD)
            </label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              max="1.00"
              value={formData.entryFee}
              onChange={(e) => setFormData({...formData, entryFee: e.target.value})}
              className="w-full p-3 bg-bg border border-subtle/30 rounded-lg text-text placeholder-subtle focus:border-accent focus:outline-none"
            />
          </div>

          {/* Closing Time */}
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Market Closes
            </label>
            <input
              type="datetime-local"
              value={formData.closingTime}
              onChange={(e) => setFormData({...formData, closingTime: e.target.value})}
              min={new Date().toISOString().slice(0, 16)}
              className="w-full p-3 bg-bg border border-subtle/30 rounded-lg text-text placeholder-subtle focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          <FrameButton 
            variant="secondary" 
            onClick={onClose}
            className="flex-1"
          >
            Cancel
          </FrameButton>
          <FrameButton 
            variant="primary" 
            onClick={handleSubmit}
            className="flex-1"
          >
            Create Market
          </FrameButton>
        </div>
      </div>
    </div>
  );
};

export default CreateMarketModal;