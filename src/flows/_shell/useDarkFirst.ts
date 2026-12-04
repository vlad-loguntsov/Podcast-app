import { useEffect } from "react";
import { useTheme } from "@/theme/ThemeProvider";

/**
 * Dark only (PO 2026-12-03, replaces the "stored choice wins" part of D5):
 * every screen opens in dark, whatever the system setting or a stored light
 * choice says. Settings has no theme choice until light mode is designed
 * screen by screen; the light tokens stay in theme.css for that later task.
 * Runs on mount only, so the DevBar's theme toggle can still preview light
 * while designing. Call it from the UI hook of every logged-in screen.
 */
export function useDarkFirst() {
  const { setMode } = useTheme();
  useEffect(() => {
    setMode("dark");
  }, [setMode]);
}
