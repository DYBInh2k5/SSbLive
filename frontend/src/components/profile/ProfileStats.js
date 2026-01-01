import React from 'react';
import { PROFILE_STATS } from '../../constants/profile';

/**
 * Profile Stats Component - Displays user statistics
 */
const ProfileStats = ({ profile }) => {
  if (!profile) return null;

  return (
    <div className="flex items-center space-x-6 mb-6 text-center">
      {PROFILE_STATS.map((stat) => (
        <StatItem
          key={stat.key}
          value={profile[stat.key] || 0}
          label={stat.label}
        />
      ))}
    </div>
  );
};

/**
 * Individual Stat Item Component
 */
const StatItem = ({ value, label }) => (
  <div>
    <p className="text-2xl font-bold text-gray-900">
      {value.toLocaleString()}
    </p>
    <p className="text-sm text-gray-600">{label}</p>
  </div>
);

export default ProfileStats;