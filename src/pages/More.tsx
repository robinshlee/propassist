import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  LogOut,
  User,
  Home,
  TrendingUp,
  LayoutList,
  Wallet,
  BarChart2,
  Calculator,
  Settings,
  Info,
  ChevronRight,
  LucideIcon,
} from 'lucide-react';
import { BottomNav } from '../components/BottomNav';
import { ComingSoonModal } from '../components/ComingSoonModal';

interface MenuItem {
  icon: LucideIcon;
  label: string;
  action: () => void;
  comingSoon?: boolean;
  description?: string;
}

interface MenuSection {
  title: string;
  items: MenuItem[];
}

export const More: React.FC = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const userName = user?.user_metadata?.full_name || 'User';
  const userEmail = user?.email || '';

  const [comingSoonModal, setComingSoonModal] = useState<{
    isOpen: boolean;
    icon: LucideIcon;
    title: string;
    description: string;
  }>({
    isOpen: false,
    icon: Home,
    title: '',
    description: '',
  });

  const showComingSoon = (icon: LucideIcon, title: string, description: string) => {
    setComingSoonModal({
      isOpen: true,
      icon,
      title,
      description,
    });
  };

  const menuSections: MenuSection[] = [
    {
      title: 'My Business',
      items: [
        {
          icon: User,
          label: 'REN Profile',
          action: () => navigate('/ren-profile'),
        },
        {
          icon: Home,
          label: 'Tenancy Management',
          action: () => showComingSoon(
            Home,
            'Tenancy Management',
            'Manage active tenancies, renewals, reminders and deposits.'
          ),
          comingSoon: true,
        },
        {
          icon: TrendingUp,
          label: 'Sales & Purchase Deals',
          action: () => showComingSoon(
            TrendingUp,
            'Sales & Purchase Deals',
            'Track offers, SPA milestones, financing and deal progress.'
          ),
          comingSoon: true,
        },
        {
          icon: LayoutList,
          label: 'Listings & Platform Scheduler',
          action: () => showComingSoon(
            LayoutList,
            'Listings & Platform Scheduler',
            'Manage your property listings and portal posting schedules.'
          ),
          comingSoon: true,
        },
        {
          icon: Wallet,
          label: 'Commission Tracker',
          action: () => showComingSoon(
            Wallet,
            'Commission Tracker',
            'Your private personal income and commission ledger.'
          ),
          comingSoon: true,
        },
        {
          icon: BarChart2,
          label: 'Market Prices',
          action: () => showComingSoon(
            BarChart2,
            'Market Prices',
            'Look up rental and sales price trends for any area.'
          ),
          comingSoon: true,
        },
      ],
    },
    {
      title: 'App',
      items: [
        {
          icon: Calculator,
          label: 'Calculators',
          action: () => showComingSoon(
            Calculator,
            'Calculators',
            'Stamp duty, RPGT, legal fees and total purchase cost.'
          ),
          comingSoon: true,
        },
        {
          icon: Settings,
          label: 'Settings',
          action: () => showComingSoon(
            Settings,
            'Settings',
            'App preferences, notifications and account management.'
          ),
          comingSoon: true,
        },
        {
          icon: Info,
          label: 'About PropAssist',
          action: () => showComingSoon(
            Info,
            'About PropAssist',
            'Version info, support and terms of use.'
          ),
          comingSoon: true,
        },
      ],
    },
  ];

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-[#1A3C5E] px-6 pt-12 pb-6">
        <h1 className="text-2xl font-bold text-white">More</h1>
      </div>

      <div className="px-6 py-6">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-[#1A3C5E] rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-2xl">
                {userName.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">{userName}</h2>
              <p className="text-sm text-gray-600">{userEmail}</p>
            </div>
          </div>
        </div>

        {menuSections.map((section, sectionIndex) => (
          <div key={section.title} className="mb-6">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">
              {section.title}
            </h3>

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              {section.items.map((item, index) => (
                <button
                  key={index}
                  onClick={item.action}
                  className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0 min-h-[52px]"
                >
                  <div className="flex items-center gap-3">
                    <item.icon size={20} className="text-gray-600" />
                    <span className="text-gray-900 font-medium">{item.label}</span>
                    {item.comingSoon && (
                      <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded font-semibold">
                        Soon
                      </span>
                    )}
                  </div>
                  <ChevronRight size={20} className="text-gray-400" />
                </button>
              ))}
            </div>

            {sectionIndex < menuSections.length - 1 && (
              <div className="h-px bg-gray-200 my-6" />
            )}
          </div>
        ))}

        <button
          onClick={handleSignOut}
          className="w-full bg-red-50 text-red-600 py-4 rounded-2xl font-semibold hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
        >
          <LogOut size={20} />
          Sign Out
        </button>
      </div>

      <ComingSoonModal
        isOpen={comingSoonModal.isOpen}
        onClose={() => setComingSoonModal({ ...comingSoonModal, isOpen: false })}
        icon={comingSoonModal.icon}
        title={comingSoonModal.title}
        description={comingSoonModal.description}
      />

      <BottomNav />
    </div>
  );
};
