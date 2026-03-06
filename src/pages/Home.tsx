import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useRenProfile } from '../hooks/useRenProfile';
import { ProfileCompletionBanner } from '../components/ProfileCompletionBanner';
import { Building2, TrendingUp, Users, FileText } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';

export const Home: React.FC = () => {
  const { user } = useAuth();
  const { isProfileComplete } = useRenProfile(user?.id);
  const [showBanner, setShowBanner] = useState(false);
  const userName = user?.user_metadata?.full_name || 'User';

  useEffect(() => {
    const bannerDismissed = localStorage.getItem('profileBannerDismissed');
    if (!isProfileComplete() && !bannerDismissed) {
      setShowBanner(true);
    }
  }, [isProfileComplete]);

  const handleDismissBanner = () => {
    setShowBanner(false);
    localStorage.setItem('profileBannerDismissed', 'true');
  };

  const stats = [
    { icon: Building2, label: 'Active Listings', value: '12', color: 'bg-blue-100 text-blue-600' },
    { icon: Users, label: 'Clients', value: '28', color: 'bg-green-100 text-green-600' },
    { icon: FileText, label: 'Documents', value: '45', color: 'bg-purple-100 text-purple-600' },
    { icon: TrendingUp, label: 'This Month', value: 'RM 85K', color: 'bg-orange-100 text-orange-600' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gradient-to-br from-[#1A3C5E] to-[#2A5A7E] px-6 pt-12 pb-8 rounded-b-3xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-blue-100 text-sm mb-1">Welcome back,</p>
            <h1 className="text-2xl font-bold text-white">{userName}</h1>
          </div>
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
            <span className="text-[#1A3C5E] font-bold text-lg">
              {userName.charAt(0).toUpperCase()}
            </span>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
          <p className="text-white/90 text-sm mb-1">Today's Date</p>
          <p className="text-white font-semibold text-lg">
            {new Date().toLocaleDateString('en-MY', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
      </div>

      <div className="px-6 -mt-6">
        {showBanner && <ProfileCompletionBanner onDismiss={handleDismissBanner} />}

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-lg font-bold text-[#1A3C5E] mb-4">Quick Stats</h2>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-4">
                <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center mb-3`}>
                  <stat.icon size={20} />
                </div>
                <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                <p className="text-xs text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-lg font-bold text-[#1A3C5E] mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {[
              { title: 'New inquiry for Damansara Heights', time: '2 hours ago', type: 'inquiry' },
              { title: 'Document signed: SPA Agreement', time: '5 hours ago', type: 'document' },
              { title: 'Viewing scheduled at Mont Kiara', time: '1 day ago', type: 'viewing' },
            ].map((activity, index) => (
              <div key={index} className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                <div className="w-2 h-2 bg-[#1A3C5E] rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};
