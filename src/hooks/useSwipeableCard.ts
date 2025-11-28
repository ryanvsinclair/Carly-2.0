import { useCallback, useState } from "react";

interface UseSwipeableCardOptions<T> {
  items: T[];
}

export function useSwipeableCard<T>({ items }: UseSwipeableCardOptions<T>) {
  const [index, setIndex] = useState(0);
  const [liked, setLiked] = useState<T[]>([]);

  const currentItem = items[index];
  const hasMore = index < items.length;

  const like = useCallback(() => {
    if (!currentItem) return;
    setLiked((prev) => [...prev, currentItem]);
    setIndex((prev) => prev + 1);
  }, [currentItem]);

  const pass = useCallback(() => {
    if (!currentItem) return;
    setIndex((prev) => prev + 1);
  }, [currentItem]);

  const reset = useCallback(() => {
    setIndex(0);
    setLiked([]);
  }, []);

  return {
    index,
    currentItem,
    liked,
    hasMore,
    like,
    pass,
    reset,
  };
}
