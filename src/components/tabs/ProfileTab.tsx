import { Award } from "lucide-react";
import type { UserProfile } from "../../types";

interface ProfileTabProps {
  userProfile: UserProfile;
  postsCount: number;
}

export const ProfileTab = ({ userProfile, postsCount }: ProfileTabProps) => {
  return (
    <div className="space-y-4">
      <div className="bg-linear-to-br from-zinc-900 via-black to-zinc-900 rounded-xl shadow-2xl p-8 text-white border border-zinc-800">
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 bg-linear-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center text-4xl mb-4 shadow-2xl shadow-amber-500/30 border-2 border-amber-500/20">
            👤
          </div>
          <h2 className="text-2xl font-bold mb-1">{userProfile.name}</h2>
          <p className="text-gray-400 mb-4">Активний користувач</p>
          <div className="flex items-center space-x-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-amber-400">
                {userProfile.engagementCount}
              </div>
              <div className="text-xs text-gray-500">Взаємодій</div>
            </div>
            <div className="w-px h-10 bg-zinc-800"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-amber-400">
                {postsCount}
              </div>
              <div className="text-xs text-gray-500">Постів</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-zinc-900 rounded-xl shadow-xl p-6 border border-zinc-800">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
          <Award className="w-5 h-5 text-amber-500" />
          <span>Ваші інтереси</span>
        </h3>
        <div className="flex flex-wrap gap-2">
          {userProfile?.interests?.map((interest) => (
            <span
              key={interest}
              className="px-4 py-2 bg-linear-to-r from-zinc-800 to-zinc-900 text-amber-400 text-sm font-semibold rounded-lg border border-zinc-700"
            >
              {interest}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
