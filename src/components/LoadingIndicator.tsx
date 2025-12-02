import { Sparkles } from "lucide-react";

export const LoadingIndicator = () => {
  return (
    <div className="bg-zinc-900 rounded-xl shadow-2xl p-12 text-center border border-zinc-800">
      <div className="w-20 h-20 bg-linear-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-amber-500/30 animate-pulse">
        <Sparkles className="w-10 h-10 text-black" />
      </div>
      <h3 className="text-xl font-bold text-white mb-2">Завантаження...</h3>
      <p className="text-gray-400">Підключаємося до сервера</p>
    </div>
  );
};
