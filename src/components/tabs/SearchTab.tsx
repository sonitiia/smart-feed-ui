import { Search, X } from "lucide-react";
import type { Post as PostType } from "../../types";
import { LoadingIndicator } from "../LoadingIndicator";
import { Post } from "../Post";

interface SearchTabProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onClearSearch: () => void;
  posts: PostType[];
  onLike: (post: PostType) => void;
  onComment: (post: PostType) => void;
  onBookmark: (post: PostType) => void;
  getRelevanceColor: (score: number) => string;
  isFetchingNextPage: boolean;
  hasNextPage: boolean;
  isQueryLoading: boolean;
  hasSearchQuery: boolean;
  lastPostRef: (node: HTMLDivElement | null) => void;
}

export const SearchTab = ({
  searchQuery,
  onSearchChange,
  onClearSearch,
  posts,
  onLike,
  onComment,
  onBookmark,
  getRelevanceColor,
  isFetchingNextPage,
  hasNextPage,
  isQueryLoading,
  hasSearchQuery,
  lastPostRef,
}: SearchTabProps) => {
  return (
    <div className="space-y-6">
      <div className="sticky top-20 z-10 bg-black/80 backdrop-blur-sm pb-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Пошук за темою, категорією..."
            className="w-full bg-gray-900 text-white rounded-xl pl-12 pr-12 py-3.5 border border-gray-800 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={onClearSearch}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      {!hasSearchQuery ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="bg-gray-900 rounded-full p-6 mb-4">
            <Search className="h-12 w-12 text-gray-600" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">
            Почніть пошук
          </h3>
          <p className="text-gray-400 max-w-md">
            Введіть ключові слова, щоб знайти цікавий контент за вашими
            інтересами
          </p>
        </div>
      ) : isQueryLoading ? (
        <LoadingIndicator />
      ) : posts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="bg-gray-900 rounded-full p-6 mb-4">
            <Search className="h-12 w-12 text-gray-600" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">
            Нічого не знайдено
          </h3>
          <p className="text-gray-400 max-w-md">
            Спробуйте інші ключові слова або перевірте правильність запиту
          </p>
        </div>
      ) : (
        <>
          <div className="text-sm text-gray-400 px-1">
            Знайдено результатів: {posts.length}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, index) => (
              <div
                key={post.id}
                ref={index === posts.length - 1 ? lastPostRef : undefined}
              >
                <Post
                  post={post}
                  onLike={() => onLike(post)}
                  onComment={() => onComment(post)}
                  onBookmark={() => onBookmark(post)}
                  getRelevanceColor={getRelevanceColor}
                />
              </div>
            ))}
          </div>

          {isFetchingNextPage && (
            <div className="flex justify-center py-8">
              <div className="flex items-center space-x-2 text-gray-400">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-amber-500"></div>
                <span>Завантаження...</span>
              </div>
            </div>
          )}

          {!hasNextPage && posts.length > 0 && (
            <div className="text-center py-8 text-gray-500">
              Всі результати завантажено
            </div>
          )}
        </>
      )}
    </div>
  );
};
