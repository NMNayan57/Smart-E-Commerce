import React from 'react';
import Icon from '../../../components/AppIcon';

const WelcomeHeader = ({ userName, notificationCount }) => {
  const currentHour = new Date()?.getHours();
  const greeting = currentHour < 12 ? 'Good morning' : currentHour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="bg-gradient-to-r from-primary to-secondary text-white p-6 rounded-md mb-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold mb-1">
            {greeting}, {userName}!
          </h1>
          <p className="text-white/80 text-sm">
            Welcome back to your personalized shopping experience
          </p>
        </div>
        <div className="relative">
          <button className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
            <Icon name="Bell" size={20} color="white" />
            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-white text-xs font-medium rounded-full w-5 h-5 flex items-center justify-center">
                {notificationCount > 9 ? '9+' : notificationCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeHeader;