import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { TrendingUp, Plus } from 'lucide-react';
import FrameButton from './FrameButton';

const Header = ({ onCreateMarket }) => {
  return (
    <header className="bg-surface border-b border-subtle/20 px-4 py-3 sm:px-6 sm:py-4">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-text">PredictorFi</h1>
            <p className="text-xs text-subtle hidden sm:block">Monetize your community</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <FrameButton 
            variant="secondary" 
            onClick={onCreateMarket}
            className="flex items-center gap-2 w-full sm:w-auto"
          >
            <Plus className="w-4 h-4" />
            Create Market
          </FrameButton>
          <ConnectButton />
        </div>
      </div>
    </header>
  );
};

export default Header;