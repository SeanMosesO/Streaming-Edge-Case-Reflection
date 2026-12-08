// UserMessageItem.tsx
import type { UserMessage } from "@/types/chat";

export function UserMessageItem({ message }: { message: UserMessage }) {
  return (
    <div className="flex justify-end" data-message-kind="user">
      <div className="max-w-[80%] rounded-2xl bg-blue-600 px-4 py-2.5 text-sm text-white">
        <p className="whitespace-pre-wrap">{message.content}</p>
      </div>
    </div>
  );
}