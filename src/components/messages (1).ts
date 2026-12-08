// ErrorMessageItem.tsx
import type { ErrorMessage } from "@/types/chat";

export function ErrorMessageItem({
  message,
  onRetry,
}: {
  message: ErrorMessage;
  onRetry?: () => void;
}) {
  return (
    <div
      className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200"
      data-message-kind="error"
      role="alert"
    >
      <p className="font-medium">Stream Error</p>
      <p className="mt-0.5 text-xs opacity-90">{message.message}</p>
      {message.retryable && onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-2 rounded bg-red-700 px-2.5 py-1 text-xs font-medium text-white hover:bg-red-800"
        >
          Retry
        </button>
      )}
    </div>
  );
}