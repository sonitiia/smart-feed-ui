import { RefreshCw, Sparkles } from "lucide-react";
import type { Post as PostType } from "../../types";
import { Post } from "../Post";

interface HomeFeedProps {
  posts: PostType[];
  onLike: (post: PostType) => void;
  onComment: (post: PostType) => void;
  onBookmark: (post: PostType) => void;
  getRelevanceColor: (score: number) => string;
  isFetchingNextPage: boolean;
  hasNextPage: boolean;
  lastPostRef: (node: HTMLDivElement | null) => void;
}

export const HomeTab = ({
  posts,
  onLike,
  onComment,
  onBookmark,
  getRelevanceColor,
  isFetchingNextPage,
  hasNextPage,
  lastPostRef,
}: HomeFeedProps) => {
  if (posts.length === 0) {
    return (
      <div className="bg-zinc-900 rounded-xl shadow-2xl p-12 text-center border border-zinc-800">
        <div className="w-20 h-20 bg-linear-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-amber-500/30">
          <Sparkles className="w-10 h-10 text-black" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">
          Почніть досліджувати!
        </h3>
        <p className="text-gray-400">
          Взаємодійте з постами, щоб ми могли підібрати контент для вас
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {posts.map((post, index) => (
        <Post
          key={post.id}
          post={post}
          onLike={() => onLike(post)}
          onComment={() => onComment(post)}
          onBookmark={() => onBookmark(post)}
          getRelevanceColor={getRelevanceColor}
          isLast={index === posts.length - 1}
          lastPostRef={lastPostRef}
        />
      ))}

      {isFetchingNextPage && (
        <div className="bg-zinc-900 rounded-xl p-8 text-center border border-zinc-800">
          <RefreshCw className="w-8 h-8 text-amber-500 animate-spin mx-auto mb-4" />
          <p className="text-gray-400">
            🧬 Генетичний алгоритм підбирає контент...
          </p>
        </div>
      )}

      {!hasNextPage && posts.length > 0 && (
        <div className="text-center text-gray-500 mt-6">
          🎉 Ви переглянули всі пости
        </div>
      )}
    </div>
  );
};
