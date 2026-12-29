"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const SAVED_KEY = "mrm_saved_gear_slugs_v1";
const COMPARE_KEY = "mrm_compare_gear_slugs_v1";
export const MAX_COMPARE_ITEMS = 3;

export interface CompareToggleResult {
  added: boolean;
  limitReached: boolean;
}

interface GearStorageContextValue {
  isHydrated: boolean;
  savedGearSlugs: string[];
  compareSlugs: string[];
  maxCompareItems: number;
  isSaved: (slug: string) => boolean;
  toggleSaved: (slug: string) => void;
  isInCompare: (slug: string) => boolean;
  toggleCompare: (slug: string) => CompareToggleResult;
  removeFromCompare: (slug: string) => void;
  clearCompare: () => void;
}

const GearStorageContext = createContext<GearStorageContextValue | null>(null);

function readSlugList(key: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return Array.from(
      new Set(parsed.filter((item): item is string => typeof item === "string" && item.trim().length > 0))
    );
  } catch {
    return [];
  }
}

function writeSlugList(key: string, slugs: string[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(slugs));
  } catch {
    // Gracefully ignore quota or private mode storage restrictions
  }
}

export function GearStorageProvider({ children }: { children: React.ReactNode }) {
  const [isHydrated, setIsHydrated] = useState(false);
  const [savedGearSlugs, setSavedGearSlugs] = useState<string[]>([]);
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);

  useEffect(() => {
    const saved = readSlugList(SAVED_KEY);
    const compared = readSlugList(COMPARE_KEY).slice(0, MAX_COMPARE_ITEMS);
    // Defer state sync to avoid synchronous setState lint warning on mount
    const frameId = window.requestAnimationFrame(() => {
      setSavedGearSlugs(saved);
      setCompareSlugs(compared);
      setIsHydrated(true);
    });

    const onStorage = (event: StorageEvent) => {
      if (event.key === SAVED_KEY) {
        setSavedGearSlugs(readSlugList(SAVED_KEY));
      } else if (event.key === COMPARE_KEY) {
        setCompareSlugs(readSlugList(COMPARE_KEY).slice(0, MAX_COMPARE_ITEMS));
      }
    };

    window.addEventListener("storage", onStorage);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const isSaved = useCallback(
    (slug: string) => savedGearSlugs.includes(slug),
    [savedGearSlugs]
  );

  const toggleSaved = useCallback((slug: string) => {
    if (!slug) return;
    setSavedGearSlugs((prev) => {
      const exists = prev.includes(slug);
      const next = exists ? prev.filter((s) => s !== slug) : [...prev, slug];
      writeSlugList(SAVED_KEY, next);
      return next;
    });
  }, []);

  const isInCompare = useCallback(
    (slug: string) => compareSlugs.includes(slug),
    [compareSlugs]
  );

  const toggleCompare = useCallback(
    (slug: string): CompareToggleResult => {
      if (!slug) return { added: false, limitReached: false };

      if (compareSlugs.includes(slug)) {
        const next = compareSlugs.filter((s) => s !== slug);
        setCompareSlugs(next);
        writeSlugList(COMPARE_KEY, next);
        return { added: false, limitReached: false };
      }

      if (compareSlugs.length >= MAX_COMPARE_ITEMS) {
        return { added: false, limitReached: true };
      }

      const next = [...compareSlugs, slug];
      setCompareSlugs(next);
      writeSlugList(COMPARE_KEY, next);
      return { added: true, limitReached: false };
    },
    [compareSlugs]
  );

  const removeFromCompare = useCallback((slug: string) => {
    setCompareSlugs((prev) => {
      const next = prev.filter((s) => s !== slug);
      writeSlugList(COMPARE_KEY, next);
      return next;
    });
  }, []);

  const clearCompare = useCallback(() => {
    setCompareSlugs([]);
    writeSlugList(COMPARE_KEY, []);
  }, []);

  const value = useMemo<GearStorageContextValue>(
    () => ({
      isHydrated,
      savedGearSlugs,
      compareSlugs,
      maxCompareItems: MAX_COMPARE_ITEMS,
      isSaved,
      toggleSaved,
      isInCompare,
      toggleCompare,
      removeFromCompare,
      clearCompare,
    }),
    [
      isHydrated,
      savedGearSlugs,
      compareSlugs,
      isSaved,
      toggleSaved,
      isInCompare,
      toggleCompare,
      removeFromCompare,
      clearCompare,
    ]
  );

  return (
    <GearStorageContext.Provider value={value}>
      {children}
    </GearStorageContext.Provider>
  );
}

export function useGearStorage() {
  const ctx = useContext(GearStorageContext);
  if (!ctx) {
    throw new Error("useGearStorage must be used within GearStorageProvider");
  }
  return ctx;
}
