"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  useSyncExternalStore,
} from "react";
import { track } from "@/lib/analytics";
import {
  addToShortlist,
  clearShortlist,
  getShortlistServerSnapshot,
  getShortlistSnapshot,
  removeFromShortlist,
  type ShortlistEntry,
  subscribeShortlist,
} from "@/lib/shortlist";

interface ShortlistContextValue {
  items: ShortlistEntry[];
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleItem: (entry: Omit<ShortlistEntry, "addedAt">) => void;
  removeItem: (id: string) => void;
  clearAll: () => void;
  hasItem: (id: string) => boolean;
}

const ShortlistContext = createContext<ShortlistContextValue>({
  items: [],
  drawerOpen: false,
  openDrawer: () => {},
  closeDrawer: () => {},
  toggleItem: () => {},
  removeItem: () => {},
  clearAll: () => {},
  hasItem: () => false,
});

export function ShortlistProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribeShortlist,
    getShortlistSnapshot,
    getShortlistServerSnapshot
  );
  const [drawerOpen, setDrawerOpen] = useState(false);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const toggleItem = useCallback((entry: Omit<ShortlistEntry, "addedAt">) => {
    const exists = getShortlistSnapshot().some((item) => item.id === entry.id);
    if (exists) {
      removeFromShortlist(entry.id);
    } else {
      addToShortlist(entry);
      track("shortlist_add", {
        item_id: entry.id,
        item_name: entry.name,
        kind: entry.kind,
      });
    }
  }, []);

  const removeItem = useCallback((id: string) => {
    removeFromShortlist(id);
  }, []);

  const clearAll = useCallback(() => {
    clearShortlist();
  }, []);

  const hasItem = useCallback(
    (id: string) => items.some((item) => item.id === id),
    [items]
  );

  return (
    <ShortlistContext.Provider
      value={{
        items,
        drawerOpen,
        openDrawer,
        closeDrawer,
        toggleItem,
        removeItem,
        clearAll,
        hasItem,
      }}
    >
      {children}
    </ShortlistContext.Provider>
  );
}

export function useShortlist() {
  return useContext(ShortlistContext);
}
