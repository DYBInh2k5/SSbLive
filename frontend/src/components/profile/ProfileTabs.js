import React from 'react';
import { DEFAULT_PROFILE_TABS } from '../../constants/profile';

/**
 * Profile Tabs Component - Navigation tabs for profile sections
 */
const ProfileTabs = ({ 
  activeTab, 
  onTabChange, 
  profile,
  customTabs = DEFAULT_PROFILE_TABS 
}) => {
  const getTabCount = (tabKey) => {
    switch (tabKey) {
      case 'posts':
        return profile?.postsCount || 0;
      case 'photos':
        return 0; // TODO: Implement photo count
      case 'videos':
        return 0; // TODO: Implement video count
      default:
        return null;
    }
  };

  return (
    <div className="border-b border-gray-200">
      <nav className="flex space-x-8">
        {customTabs.map((tab) => {
          const count = getTabCount(tab.key);
          
          return (
            <TabButton
              key={tab.key}
              tab={tab}
              count={count}
              isActive={activeTab === tab.key}
              onClick={() => onTabChange(tab.key)}
            />
          );
        })}
      </nav>
    </div>
  );
};

/**
 * Individual Tab Button Component
 */
const TabButton = ({ tab, count, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
      isActive
        ? 'border-pink-500 text-pink-600'
        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
    }`}
    aria-label={`Chuyển đến tab ${tab.label}`}
  >
    {tab.label}
    {count !== null && (
      <span className="ml-2 text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
        {count}
      </span>
    )}
  </button>
);

export default ProfileTabs;