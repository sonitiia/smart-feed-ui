import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { postService } from "../services";
import type { Post } from "../types";

const PAGE_COUNT = 5;

export const useRecommendedPosts = (
  isInitialized: boolean,
  activeTab: string
) => {
  const { ref, inView } = useInView({ threshold: 0.1 });
  const queryClient = useQueryClient();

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
    number[]
  >({
    queryKey: ["recommendedPosts", isInitialized],
    enabled: isInitialized && activeTab === "home",
    initialPageParam: [] as number[],
    queryFn: async ({ pageParam = [] }) => {
      const viewedIds: number[] = pageParam ?? [];

      const posts = await postService.getRecommended(viewedIds, PAGE_COUNT);
      return posts.map((p) => ({ ...p, liked: false, bookmarked: false }));
    },
    getNextPageParam: (lastPage, allPages) => {
      if (!lastPage || lastPage.length === 0) return undefined;
      const viewedIds = allPages.flat().map((p) => p.id);
      return viewedIds;
    },
  });

  const posts = data?.pages?.flat() ?? [];

  const updatePost = useCallback(
    (postId: number, updates: Partial<Post>) => {
      queryClient.setQueryData<
        import("@tanstack/react-query").InfiniteData<Post[]>
      >(["recommendedPosts", isInitialized], (oldData) => {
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
    [queryClient, isInitialized]
  );

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  return {
    posts,
    ref,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isQueryLoading,
    error,
    updatePost,
  };
};
