"use client";

import { createContext, useContext, useMemo, useState } from "react";

type NavShellContextValue = {
  navOpen: boolean;
  setNavOpen: (value: boolean) => void;
  toggleNav: () => void;
  mobileSidebarOpen: boolean;
  setMobileSidebarOpen: (value: boolean) => void;
  toggleMobileSidebar: () => void;
};

const NavShellContext = createContext<NavShellContextValue | null>(null);

export function NavShellProvider({ children }: { children: React.ReactNode }) {
  // Closed by default: an open mega-menu pushed every page's content ~540px
  // below the fold, so search visitors landed on a menu instead of the tool.
  const [navOpen, setNavOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const value = useMemo(
    () => ({
      navOpen,
      setNavOpen,
      toggleNav: () => setNavOpen((prev) => !prev),
      mobileSidebarOpen,
      setMobileSidebarOpen,
      toggleMobileSidebar: () => setMobileSidebarOpen((prev) => !prev),
    }),
    [navOpen, mobileSidebarOpen],
  );

  return <NavShellContext.Provider value={value}>{children}</NavShellContext.Provider>;
}

export function useNavShell() {
  const ctx = useContext(NavShellContext);
  if (!ctx) {
    throw new Error("useNavShell must be used inside NavShellProvider");
  }
  return ctx;
}
