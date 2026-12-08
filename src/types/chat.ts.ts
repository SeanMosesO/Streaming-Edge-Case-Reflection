export type StreamStatus = "submitted" | "streaming" | "ready" | "error";

export interface UserMessage {
  id: string;
  kind: "user";
  content: string;
  createdAt?: Date;
}

export interface AssistantMessage {
  id: string;
  kind: "assistant";
  content: string;
  isStreaming: boolean;
}

export interface StatusMessage {
  id: string;
  kind: "status";
  stage: "submitted" | "streaming" | "completed";
  label: string;
}

export interface ErrorMessage {
  id: string;
  kind: "error";
  message: string;
  retryable?: boolean;
}

export type ChatMessage =
  | UserMessage
  | AssistantMessage
  | StatusMessage
  | ErrorMessage;