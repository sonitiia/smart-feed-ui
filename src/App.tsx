import { useCallback, useEffect, useState } from "react";
import { LoadingIndicator } from "./components/LoadingIndicator";
import { Header } from "./components/layout/Header";
import { Notification } from "./components/Notification";
import { HomeTab } from "./components/tabs/HomeTab";
import { ProfileTab } from "./components/tabs/ProfileTab";
import { SearchTab } from "./components/tabs/SearchTab";
import { useRecommendedPosts } from "./hooks/useRecommendedPosts";
import { useSearchPosts } from "./hooks/useSearchPosts";
import {
  authService,
  engagementService,
  postService,
  userService,
} from "./services";
import type { Post as PostType, TabType, UserProfile } from "./types";

export const App = () => {
  const [activeTab, setActiveTab] = useState<TabType>("home");
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: "Завантаження...",
    interests: [],
    engagementCount: 0,
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showOptimizing, setShowOptimizing] = useState<boolean>(false);
  const [isInitialized, setIsInitialized] = useState<boolean>(false);

  const {
    posts: postsList,
    ref,
    isFetchingNextPage,
    hasNextPage,
    updatePost,
  } = useRecommendedPosts(isInitialized, activeTab);

  const {
    posts: searchPosts,
    ref: searchRef,
    searchQuery,
    setSearchQuery,
    clearSearch,
    isFetchingNextPage: isSearchFetching,
    hasNextPage: hasSearchNextPage,
    isQueryLoading: isSearchLoading,
    hasSearchQuery,
    updatePost: updateSearchPost,
  } = useSearchPosts(isInitialized, activeTab);

  useEffect(() => {
    const initApp = async () => {
      try {
        const hasSession = authService.loadSession();

        if (!hasSession) {
          const initData = await authService.init("Софія Тимечко");
          setUserProfile({
            name: initData.user.name,
            interests: initData.user.interests,
            engagementCount: 0,
          });
        } else {
          const profile = await userService.getProfile();
          setUserProfile({
            name: profile.name,
            interests: profile.interests,
            engagementCount: profile.engagementCount,
          });
        }

        setIsInitialized(true);
      } catch (error) {
        console.error("Помилка ініціалізації:", error);
      }
    };

    initApp();
  }, []);

  const trackEngagement = useCallback(
    async (post: PostType, type: "like" | "comment" | "bookmark") => {
      try {
        const result = await engagementService.track(
          post.category,
          post.subcategory,
          type
        );
        setUserProfile((prev) => ({
          ...prev,
          engagementCount: result.engagementCount,
        }));
      } catch (error) {
        console.error(`Помилка трекінгу ${type}:`, error);
      }
    },
    []
  );

  const handlePostUpdate = useCallback(
    (
      postId: number,
      updates: Partial<PostType>,
      listType: "home" | "search"
    ) => {
      if (listType === "home") {
        updatePost(postId, updates);
      } else {
        updateSearchPost(postId, updates);
      }
    },
    [updatePost, updateSearchPost]
  );

  const handleLike = useCallback(
    async (post: PostType, listType: "home" | "search") => {
      const newLiked = !post.liked;

      handlePostUpdate(
        post.id,
        {
          liked: newLiked,
          likes: newLiked ? post.likes + 1 : post.likes - 1,
        },
        listType
      );

      if (newLiked) {
        await trackEngagement(post, "like");
      }
    },
    [trackEngagement, handlePostUpdate]
  );

  const handleBookmark = useCallback(
    async (post: PostType, listType: "home" | "search") => {
      const newBookmarked = !post.bookmarked;

      handlePostUpdate(post.id, { bookmarked: newBookmarked }, listType);

      if (newBookmarked) {
        await trackEngagement(post, "bookmark");
      }
    },
    [trackEngagement, handlePostUpdate]
  );

  const handleComment = useCallback(
    async (post: PostType, listType: "home" | "search") => {
      handlePostUpdate(post.id, { comments: post.comments + 1 }, listType);

      await trackEngagement(post, "comment");
    },
    [trackEngagement, handlePostUpdate]
  );

  const optimizeRecommendations = useCallback(async () => {
    setIsLoading(true);
    setShowOptimizing(true);

    try {
      const viewedPostIds = postsList.map((p) => p.id);

      await postService.getRecommended(viewedPostIds);

      setIsLoading(false);
      setTimeout(() => setShowOptimizing(false), 2000);
    } catch (error) {
      console.error("Помилка отримання рекомендацій:", error);
      setIsLoading(false);
      setShowOptimizing(false);
    }
  }, [postsList]);

  const getRelevanceColor = useCallback((score: number): string => {
    if (score >= 90) return "bg-gradient-to-r from-amber-500 to-amber-600";
    if (score >= 80) return "bg-gradient-to-r from-amber-400 to-amber-500";
    return "bg-gradient-to-r from-gray-600 to-gray-700";
  }, []);

  const renderContent = () => {
    if (!isInitialized) {
      return <LoadingIndicator />;
    }

    if (activeTab === "home") {
      return (
        <HomeTab
          posts={postsList}
          onLike={(post) => handleLike(post, "home")}
          onComment={(post) => handleComment(post, "home")}
          onBookmark={(post) => handleBookmark(post, "home")}
          getRelevanceColor={getRelevanceColor}
          isFetchingNextPage={isFetchingNextPage}
          hasNextPage={hasNextPage}
          lastPostRef={ref}
        />
      );
    }

    if (activeTab === "search") {
      return (
        <SearchTab
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onClearSearch={clearSearch}
          posts={searchPosts}
          onLike={(post) => handleLike(post, "search")}
          onComment={(post) => handleComment(post, "search")}
          onBookmark={(post) => handleBookmark(post, "search")}
          getRelevanceColor={getRelevanceColor}
          isFetchingNextPage={isSearchFetching}
          hasNextPage={hasSearchNextPage}
          isQueryLoading={isSearchLoading}
          hasSearchQuery={hasSearchQuery}
          lastPostRef={searchRef}
        />
      );
    }

    if (activeTab === "profile") {
      return (
        <ProfileTab userProfile={userProfile} postsCount={postsList.length} />
      );
    }

    return null;
  };

  return (
    <div className="min-h-screen bg-black">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOptimize={optimizeRecommendations}
        isLoading={isLoading}
        isInitialized={isInitialized}
      />

      <Notification show={showOptimizing} text="Контент оновлено!" />

      <div className="max-w-6xl mx-auto px-4 py-6">{renderContent()}</div>
    </div>
  );
};
