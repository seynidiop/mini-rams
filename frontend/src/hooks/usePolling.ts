import { useEffect } from "react";

export function usePolling(callback: () => void | Promise<void>, intervalMs: number): void {
  useEffect(() => {
    void callback();
    const timer = setInterval(() => void callback(), intervalMs);
    return () => clearInterval(timer);
  }, [callback, intervalMs]);
}
