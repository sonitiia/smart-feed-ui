import { Sparkles } from "lucide-react";

interface NotificationProps {
  show: boolean;
  text: string;
}

export const Notification = ({ show, text }: NotificationProps) => {
  if (!show) return null;

  return (
    <div className="fixed top-42 left-1/2 transform -translate-x-1/2 z-50 bg-linear-to-r from-amber-500 to-amber-600 text-black px-6 py-3 rounded-lg shadow-2xl shadow-amber-500/50 border border-amber-400">
      <div className="flex items-center space-x-2">
        <Sparkles className="w-5 h-5" />
        <span className="font-bold text-sm">{text}</span>
      </div>
    </div>
  );
};
