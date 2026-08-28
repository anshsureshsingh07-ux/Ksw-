import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Sparkles, ArrowRight } from 'lucide-react';

interface AnnouncementBarProps {
  onNavigate: (page: string) => void;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({ onNavigate }) => {
  const { settings } = useAuth();

  if (!settings.announcement?.enabled || !settings.announcement.text) {
    return null;
  }

  return (
    <div id="announcement-banner" className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 text-white text-xs sm:text-sm py-2 px-4 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 flex-wrap sm:flex-nowrap">
        <div className="flex items-center gap-2 font-medium tracking-wide">
          <Sparkles className="w-4 h-4 text-amber-200 shrink-0 animate-pulse" />
          <span>{settings.announcement.text}</span>
        </div>
        {settings.announcement.link && (
          <button
            onClick={() => onNavigate('study-hub')}
            className="inline-flex items-center gap-1 font-semibold text-amber-100 hover:text-white underline underline-offset-2 shrink-0 transition-colors text-xs ml-auto sm:ml-0"
          >
            <span>Explore Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
