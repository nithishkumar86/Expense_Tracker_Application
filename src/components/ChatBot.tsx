"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";

interface ChatMessage {
  id: string;
  role: "user" | "bot";
  text: string;
}

const GREETING: ChatMessage = {
  id: "greeting",
  role: "bot",
  text: "Hi! Ask me anything about your expenses.",
};

const PLACEHOLDER_REPLY = "I'll be able to answer once I'm connected.";

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([GREETING]);
  const [draft, setDraft] = useState("");
  const nextMessageId = useRef(0);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  function closePanel() {
    setIsOpen(false);
    toggleButtonRef.current?.focus();
  }

  function handlePanelKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      closePanel();
      return;
    }

    if (event.key !== "Tab" || !panelRef.current) {
      return;
    }

    const focusable = panelRef.current.querySelectorAll<HTMLElement>(
      "button, input, [href], [tabindex]:not([tabindex='-1'])",
    );
    if (focusable.length === 0) {
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (text === "") {
      return;
    }

    const userMessageId = `user-${nextMessageId.current++}`;
    const botMessageId = `bot-${nextMessageId.current++}`;
    setMessages((previous) => [
      ...previous,
      { id: userMessageId, role: "user", text },
      { id: botMessageId, role: "bot", text: PLACEHOLDER_REPLY },
    ]);
    setDraft("");
  }

  return (
    <>
      {isOpen && (
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="chatbot-heading"
          onKeyDown={handlePanelKeyDown}
          className="fixed bottom-24 right-6 z-50 flex max-h-[70vh] w-80 flex-col rounded-2xl border border-border bg-surface shadow-lg"
        >
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <h2
              id="chatbot-heading"
              className="text-sm font-semibold text-text"
            >
              Chat
            </h2>
            <button
              type="button"
              onClick={closePanel}
              aria-label="Close chat panel"
              className="rounded-full p-1 text-text-muted hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              ✕
            </button>
          </div>
          <div
            role="log"
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto px-4 py-3"
          >
            {messages.map((message) => (
              <p
                key={message.id}
                className={
                  message.role === "user"
                    ? "ml-auto max-w-[85%] rounded-lg bg-brand px-3 py-2 text-sm text-white"
                    : "mr-auto max-w-[85%] rounded-lg bg-brand-tint px-3 py-2 text-sm text-text"
                }
              >
                {message.text}
              </p>
            ))}
          </div>
          <form onSubmit={handleSubmit} className="border-t border-border p-3">
            <label
              htmlFor="chatbot-input"
              className="mb-2 block text-sm font-semibold text-text"
            >
              Your message
            </label>
            <div className="flex gap-2">
              <input
                ref={inputRef}
                id="chatbot-input"
                type="text"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                maxLength={500}
                className="h-11 flex-1 rounded-lg border border-border px-3 text-sm text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              />
              <button
                type="submit"
                className="h-11 rounded-lg bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                Send
              </button>
            </div>
          </form>
        </div>
      )}
      <button
        ref={toggleButtonRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close chat" : "Open chat"}
        aria-expanded={isOpen}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-lg hover:bg-brand-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        Bot
      </button>
    </>
  );
}
