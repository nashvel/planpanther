import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

const STORAGE_KEY = 'planpanther_bookmarks_v1';

interface BookmarksContextValue {
  bookmarkedIds: string[];
  isBookmarked: (projectId: string) => boolean;
  toggleBookmark: (projectId: string) => void;
  clearBookmarks: () => void;
}

const BookmarksContext = createContext<BookmarksContextValue | null>(null);

function readStoredBookmarks(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === 'string');
  } catch {
    return [];
  }
}

export function BookmarksProvider({ children }: { children: ReactNode }) {
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(readStoredBookmarks);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarkedIds));
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }, [bookmarkedIds]);

  const isBookmarked = useCallback(
    (projectId: string) => bookmarkedIds.includes(projectId),
    [bookmarkedIds]
  );

  const toggleBookmark = useCallback((projectId: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(projectId)
        ? prev.filter((id) => id !== projectId)
        : [projectId, ...prev]
    );
  }, []);

  const clearBookmarks = useCallback(() => {
    setBookmarkedIds([]);
  }, []);

  const value = useMemo(
    () => ({
      bookmarkedIds,
      isBookmarked,
      toggleBookmark,
      clearBookmarks,
    }),
    [bookmarkedIds, isBookmarked, toggleBookmark, clearBookmarks]
  );

  return <BookmarksContext.Provider value={value}>{children}</BookmarksContext.Provider>;
}

export function useBookmarks(): BookmarksContextValue {
  const ctx = useContext(BookmarksContext);
  if (!ctx) {
    throw new Error('useBookmarks must be used within a BookmarksProvider');
  }
  return ctx;
}
