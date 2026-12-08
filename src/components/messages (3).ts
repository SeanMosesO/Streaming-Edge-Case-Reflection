// AssistantMessageItem.tsx
import type { AssistantMessage } from "@/types/chat";

export function AssistantMessageItem({ message }: { message: AssistantMessage }) {
  return (
    <div className="flex justify-start" data-message-kind="assistant">
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
          message.isStreaming
            ? "border border-amber-400/60 bg-amber-50/40 text-zinc-900 dark:bg-amber-950/20 dark:text-zinc-100"
            : "border border-zinc-200 bg-white text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
        }`}
      >
        <div className="mb-1 flex items-center gap-2 text-[11px] font-medium text-zinc-500">
          <span>Assistant</span>
          {message.isStreaming ? (
            <span className="rounded bg-amber-200/80 px-1.5 py-0.5 text-amber-900 dark:bg-amber-900/60 dark:text-amber-200">
              Streaming
            </span>
          ) : (
            <span className="text-zinc-400">Completed</span>
          )}
        </div>
        <p
          className={`whitespace-pre-wrap ${
            message.isStreaming ? "assistant-streaming-text" : ""
          }`}
        >
          {message.content}
        </p>
      </div>
    </div>
  );
}