// StatusMessageItem.tsx
import type { StatusMessage } from "@/types/chat";

export function StatusMessageItem({ message }: { message: StatusMessage }) {
  return (
    <div
      className="flex items-center justify-center py-1"
      data-message-kind="status"
      role="status"
      aria-live="polite"
    >
      <span className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
        {message.stage !== "completed" && (
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
        )}
        {message.label}
      </span>
    </div>
  );
}