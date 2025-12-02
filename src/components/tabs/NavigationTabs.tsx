import { Bell, Home, Plus, Search, User } from "lucide-react";
import type { TabType } from "../../types";

interface NavigationTabsProps {
  activeTab: TabType;
  isLoading: boolean;
  isInitialized: boolean;
  onTabChange: (tab: TabType) => void;
  onCreatePostClick: () => void;
}

export const NavigationTabs = ({
  activeTab,
  isLoading,
  isInitialized,
  onTabChange,
  onCreatePostClick,
}: NavigationTabsProps) => {
  const tabs = [
    { id: "home" as TabType, icon: Home, label: "Головна" },
    { id: "search" as TabType, icon: Search, label: "Пошук" },
    { id: "notifications" as TabType, icon: Bell, label: "Сповіщення" },
    { id: "profile" as TabType, icon: User, label: "Профіль" },
  ];

  return (
    <div className="flex items-center justify-center space-x-2">
      {tabs.map((tab, index) => (
        <div
          key={tab.id}
          className="flex items-center justify-center space-x-2"
        >
          {index === 2 && (
            <button
              key="create"
              className="flex items-center justify-center w-12 h-12 bg-linear-to-br from-amber-500 to-amber-600 rounded-lg shadow-lg shadow-amber-500/30 hover:shadow-xl hover:shadow-amber-500/40 transition-all transform hover:scale-105 border border-amber-500/20"
              type="button"
              disabled={!isInitialized || isLoading}
              onClick={onCreatePostClick}
            >
              <Plus className="w-6 h-6 text-black" />
            </button>
          )}
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center space-x-2 px-6 py-2.5 rounded-lg transition-all font-semibold border ${
              activeTab === tab.id
                ? "bg-linear-to-r from-amber-500 to-amber-600 text-black shadow-lg shadow-amber-500/30 border-amber-500"
                : "text-gray-400 hover:bg-zinc-900 border-transparent hover:text-white"
            }`}
            type="button"
          >
            <tab.icon className="w-5 h-5" />
            <span className="text-sm">{tab.label}</span>
          </button>
        </div>
      ))}
    </div>
  );
};
