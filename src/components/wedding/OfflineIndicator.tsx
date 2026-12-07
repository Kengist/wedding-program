import { useOnlineStatus } from "../../hooks/useOnlineStatus.ts";

export function OfflineIndicator() {
  const online = useOnlineStatus();

  return (
    <p
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
        online ? "bg-pine/10 text-pine" : "bg-peach/15 text-peach-deep"
      }`}
      role="status"
      aria-label={
        online
          ? "You are online"
          : "You are offline. Hymns, prayers and readings saved on this phone are still available."
      }
    >
      <span
        aria-hidden="true"
        className={`h-2 w-2 rounded-full ${online ? "bg-pine" : "bg-peach"}`}
      />
      {online ? "Online" : "Offline"}
    </p>
  );
}
