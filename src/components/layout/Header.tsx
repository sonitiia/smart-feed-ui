import { RefreshCw, Sparkles } from "lucide-react";
import type { TabType } from "../../types";
import { NavigationTabs } from "../tabs/NavigationTabs";

interface HeaderProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  onOptimize: () => void;
  isLoading: boolean;
  isInitialized: boolean;
}

export const Header = ({
  activeTab,
  onTabChange,
  onOptimize,
  isLoading,
  isInitialized,
}: HeaderProps) => {
  return (
    <header className="bg-zinc-950 border-b border-zinc-800 sticky top-0 z-50 shadow-2xl">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="bg-linear-to-br from-amber-500 to-amber-600 p-2.5 rounded-xl shadow-lg shadow-amber-500/30">
              <Sparkles className="w-6 h-6 text-black" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-linear-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                SmartFeed
              </h1>
              <p className="text-xs text-gray-500">Персоналізований контент</p>
            </div>
          </div>

          <button
            onClick={onOptimize}
            disabled={isLoading || !isInitialized}
            className={`flex items-center space-x-2 px-5 py-2.5 rounded-lg font-semibold transition-all shadow-lg border ${
              isLoading || !isInitialized
                ? "bg-zinc-800 border-zinc-700 cursor-not-allowed text-gray-500"
                : "bg-linear-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black border-amber-500 shadow-amber-500/30"
            }`}
            type="button"
          >
            <RefreshCw
              className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`}
            />
            <span className="text-sm">
              {isLoading ? "Генерація..." : "Оновити"}
            </span>
          </button>
        </div>

        <NavigationTabs activeTab={activeTab} onTabChange={onTabChange} />
      </div>
    </header>
  );
};
