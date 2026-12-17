import { useEffect } from "react";
import { markDevicesSeen } from "../../api/devices";

/**
 * Opening the app, and every return to a tab that was hidden, tells the server that the user is
 * looking at their mail (POST /devices/seen), which has their phone remove its notifications.
 * Mounted by the signed-in layout only. Fire and forget: nothing here is worth an error.
 */
export function useMarkSeen(): void {
  useEffect(() => {
    const seen = () => void markDevicesSeen().catch(() => undefined);
    const onVisibility = () => {
      if (document.visibilityState === "visible") seen();
    };
    if (document.visibilityState === "visible") seen();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);
}
