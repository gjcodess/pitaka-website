import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  DEFAULT_LEATHER_FINISH_ID,
  type LeatherFinish,
  type LeatherFinishId,
  resolveLeatherFinish,
} from "../theme/finishes";

const STORAGE_KEY = "pitaka-website-leather-finish";

type LeatherThemeContextValue = {
  finish: LeatherFinish;
  finishId: LeatherFinishId;
  setFinishId: (id: LeatherFinishId) => void;
};

const LeatherThemeContext = createContext<LeatherThemeContextValue | null>(null);

export function LeatherThemeProvider({ children }: { children: React.ReactNode }) {
  const [finishId, setFinishIdState] = useState<LeatherFinishId>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return resolveLeatherFinish(saved).id;
    } catch {
      return DEFAULT_LEATHER_FINISH_ID;
    }
  });

  const finish = useMemo(() => resolveLeatherFinish(finishId), [finishId]);

  const setFinishId = useCallback((id: LeatherFinishId) => {
    setFinishIdState(id);
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--leather-light", finish.colors[0]);
    root.style.setProperty("--leather-mid", finish.colors[1]);
    root.style.setProperty("--leather-dark", finish.colors[2]);
    root.style.setProperty("--leather-edge", finish.edge);
    root.style.setProperty("--leather-thread", finish.thread);
    root.style.setProperty("--leather-accent", finish.accent);
    root.style.setProperty("--leather-soft", finish.soft);
    root.style.setProperty("--pitaka-page", finish.page);

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", finish.colors[1]);
    }
  }, [finish]);

  const value = useMemo(
    () => ({ finish, finishId, setFinishId }),
    [finish, finishId, setFinishId]
  );

  return (
    <LeatherThemeContext.Provider value={value}>
      {children}
    </LeatherThemeContext.Provider>
  );
}

export function useLeatherTheme() {
  const ctx = useContext(LeatherThemeContext);
  if (!ctx) {
    throw new Error("useLeatherTheme must be used within LeatherThemeProvider");
  }
  return ctx;
}
