import React from 'react';
import { Trophy, Medal, Award } from 'lucide-react';

const Leaderboard = ({ users = [] }) => {
  const getIcon = (rank) => {
    switch (rank) {
      case 1: return <Trophy className="w-5 h-5 text-yellow-400" />;
      case 2: return <Medal className="w-5 h-5 text-gray-400" />;
      case 3: return <Award className="w-5 h-5 text-orange-400" />;
      default: return <span className="w-5 h-5 flex items-center justify-center text-subtle text-sm">#{rank}</span>;
    }
  };

  // Mock data for demonstration
  const mockUsers = [
    { id: 1, username: 'crypto_prophet', correctPredictions: 15, totalPredictions: 18, winRate: 83.3 },
    { id: 2, username: 'market_wizard', correctPredictions: 12, totalPredictions: 15, winRate: 80.0 },
    { id: 3, username: 'prediction_king', correctPredictions: 10, totalPredictions: 14, winRate: 71.4 },
    { id: 4, username: 'future_seer', correctPredictions: 8, totalPredictions: 12, winRate: 66.7 },
    { id: 5, username: 'oracle_master', correctPredictions: 7, totalPredictions: 11, winRate: 63.6 },
  ];

  const displayUsers = users.length > 0 ? users : mockUsers;

  return (
    <div className="bg-surface rounded-xl p-4 sm:p-6 border border-subtle/20">
      <h2 className="text-lg sm:text-xl font-semibold text-text mb-4 flex items-center gap-2">
        <Trophy className="w-5 h-5 text-accent" />
        Top Predictors
      </h2>

      <div className="space-y-3">
        {displayUsers.slice(0, 5).map((user, index) => (
          <div key={user.id} className="flex items-center justify-between p-3 bg-bg rounded-lg">
            <div className="flex items-center gap-3">
              {getIcon(index + 1)}
              <div>
                <div className="font-medium text-text">@{user.username}</div>
                <div className="text-sm text-subtle">
                  {user.correctPredictions}/{user.totalPredictions} correct
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-medium text-accent">{user.winRate}%</div>
              <div className="text-xs text-subtle">win rate</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Leaderboard;