import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { postService } from "../services";
import type { Post } from "../types";

const PAGE_COUNT = 5;

export const useSearchPosts = (isInitialized: boolean, activeTab: string) => {
  const { ref, inView } = useInView({ threshold: 0.1 });
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [debouncedQuery, setDebouncedQuery] = useState<string>("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: isQueryLoading,
    error,
  } = useInfiniteQuery<
    Post[],
    Error,
    import("@tanstack/react-query").InfiniteData<Post[]>,
    (string | boolean)[],
    number
  >({
    queryKey: ["searchPosts", isInitialized, debouncedQuery],
    enabled:
      isInitialized && activeTab === "search" && debouncedQuery.length > 0,
    initialPageParam: 0,
    queryFn: async ({ pageParam = 0 }) => {
      const offset: number = pageParam ?? 0;

      const posts = await postService.search(
        debouncedQuery,
        offset,
        PAGE_COUNT
      );
      return posts.map((p) => ({ ...p, liked: false, bookmarked: false }));
    },
    getNextPageParam: (lastPage, allPages) => {
      if (!lastPage || lastPage.length < PAGE_COUNT) return undefined;
      return allPages.flat().length;
    },
  });

  const posts = data?.pages?.flat() ?? [];

  const updatePost = useCallback(
    (postId: number, updates: Partial<Post>) => {
      queryClient.setQueryData<
        import("@tanstack/react-query").InfiniteData<Post[]>
      >(["searchPosts", isInitialized, debouncedQuery], (oldData) => {
        if (!oldData) return oldData;

        return {
          ...oldData,
          pages: oldData.pages.map((page) =>
            page.map((post) =>
              post.id === postId ? { ...post, ...updates } : post
            )
          ),
        };
      });
    },
    [queryClient, isInitialized, debouncedQuery]
  );

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  const clearSearch = useCallback(() => {
    setSearchQuery("");
    setDebouncedQuery("");
  }, []);

  return {
    posts,
    ref,
    searchQuery,
    setSearchQuery,
    clearSearch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isQueryLoading,
    error,
    updatePost,
    hasSearchQuery: debouncedQuery.length > 0,
  };
};
