import { Bookmark, Heart, MessageCircle, Share2 } from "lucide-react";
import type { Post as PostType } from "../types";

interface PostProps {
  post: PostType;
  onLike: (postId: number) => void;
  onComment: (postId: number) => void;
  onBookmark: (postId: number) => void;
  getRelevanceColor: (score: number) => string;
  isLast?: boolean;
  lastPostRef?: (node: HTMLDivElement | null) => void;
}

export const Post = ({
  post,
  onLike,
  onComment,
  onBookmark,
  getRelevanceColor,
  isLast,
  lastPostRef,
}: PostProps) => {
  return (
    <div className="bg-zinc-900 rounded-xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-zinc-800">
      <div className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-linear-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center text-xl shadow-lg shadow-amber-500/20">
              {post.avatar}
            </div>
            <div>
              <h3 className="font-bold text-white text-sm">{post.author}</h3>
              <p className="text-xs text-gray-500">{post.time}</p>
            </div>
          </div>
          {post.relevanceScore && (
            <div className="flex items-center space-x-2">
              <div
                className={`${getRelevanceColor(
                  post.relevanceScore
                )} px-3 py-1 rounded-lg shadow-lg`}
              >
                <span className="text-xs font-bold text-black">
                  {post.relevanceScore}%
                </span>
              </div>
            </div>
          )}
        </div>

        <p className="text-gray-300 text-sm mb-4 leading-relaxed">
          {post.content}
        </p>

        {post.image && (
          <div className="relative w-full h-64 bg-linear-to-br from-zinc-800 to-zinc-900 rounded-lg overflow-hidden mb-4 shadow-inner border border-zinc-800">
            <div className="absolute inset-0 flex items-center justify-center">
              <img
                src={post.image}
                alt={post.subcategory}
                className="max-w-full max-h-full object-contain"
              />
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
          <button
            onClick={() => onLike(post.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
              post.liked
                ? "bg-red-500/20 text-red-400 border border-red-500/30"
                : "hover:bg-zinc-800 text-gray-400 border border-transparent"
            }`}
            type="button"
          >
            <Heart className={`w-5 h-5 ${post.liked ? "fill-current" : ""}`} />
            <span className="text-sm font-semibold">{post.likes}</span>
          </button>

          <button
            onClick={() => onComment(post.id)}
            className="flex items-center space-x-2 px-4 py-2 text-gray-400 hover:bg-zinc-800 rounded-lg transition-all border border-transparent"
            type="button"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="text-sm font-semibold">{post.comments}</span>
          </button>

          <button
            className="flex items-center space-x-2 px-4 py-2 text-gray-400 hover:bg-zinc-800 rounded-lg transition-all border border-transparent"
            type="button"
          >
            <Share2 className="w-5 h-5" />
          </button>

          <button
            onClick={() => onBookmark(post.id)}
            className={`p-2 rounded-lg transition-all ${
              post.bookmarked
                ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                : "hover:bg-zinc-800 text-gray-400 border border-transparent"
            }`}
            type="button"
          >
            <Bookmark
              className={`w-5 h-5 ${post.bookmarked ? "fill-current" : ""}`}
            />
          </button>
        </div>
      </div>

      <div className="px-5 pb-5">
        <div className="bg-linear-to-r from-zinc-800 to-zinc-900 rounded-lg p-3 border border-zinc-800">
          <span className="text-xs font-semibold text-amber-400">
            #{post.subcategory}
          </span>
        </div>
      </div>
      {isLast && <div ref={lastPostRef} className="h-20" />}
    </div>
  );
};
