"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useChat } from "@ai-sdk/react";
import type { ChatMessage } from "@/types/chat";
import { UserMessageItem } from "./messages/UserMessageItem";
import { AssistantMessageItem } from "./messages/AssistantMessageItem";
import { StatusMessageItem } from "./messages/StatusMessageItem";
import { ErrorMessageItem } from "./messages/ErrorMessageItem";

function extractText(parts: Array<{ type: string; text?: string }>): string {
  return parts
    .filter((part) => part.type === "text" && typeof part.text === "string")
    .map((part) => part.text)
    .join("");
}

export function StreamingChat() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status, error, regenerate } = useChat();

  const isStreaming = status === "streaming";
  const isBusy = status === "submitted" || status === "streaming";

  const viewMessages: ChatMessage[] = useMemo(() => {
    const items: ChatMessage[] = [];
    const lastIdx = messages.length - 1;

    messages.forEach((m, idx) => {
      const text = extractText(
        (m.parts ?? []) as Array<{ type: string; text?: string }>
      );
      if (m.role === "user") {
        items.push({ id: m.id, kind: "user", content: text });
      } else if (m.role === "assistant") {
        const activeStream = isStreaming && idx === lastIdx;
        items.push({
          id: m.id,
          kind: "assistant",
          content: text,
          isStreaming: activeStream,
        });
      }
    });

    if (status === "submitted") {
      items.push({
        id: "status-submitted",
        kind: "status",
        stage: "submitted",
        label: "Waiting for model response...",
      });
    } else if (status === "streaming") {
      items.push({
        id: "status-streaming",
        kind: "status",
        stage: "streaming",
        label: "Streaming tokens...",
      });
    }

    if (status === "error" || error) {
      items.push({
        id: "error-stream",
        kind: "error",
        message: error?.message ?? "Unable to complete the streaming response.",
        retryable: true,
      });
    }

    return items;
  }, [messages, status, isStreaming, error]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isBusy) return;
    setInput("");
    void sendMessage({ text: trimmed });
  }

  return (
    <section className="mx-auto flex h-[600px] max-w-2xl flex-col rounded-2xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {viewMessages.map((msg) => {
          switch (msg.kind) {
            case "user":
              return <UserMessageItem key={msg.id} message={msg} />;
            case "assistant":
              return <AssistantMessageItem key={msg.id} message={msg} />;
            case "status":
              return <StatusMessageItem key={msg.id} message={msg} />;
            case "error":
              return (
                <ErrorMessageItem
                  key={msg.id}
                  message={msg}
                  onRetry={() => void regenerate()}
                />
              );
          }
        })}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex gap-2 border-t border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          disabled={isBusy}
          className="flex-1 rounded-xl border border-zinc-300 bg-transparent px-3.5 py-2 text-sm focus:outline-none disabled:opacity-50 dark:border-zinc-700"
        />
        <button
          type="submit"
          disabled={isBusy || !input.trim()}
          className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </section>
  );
}