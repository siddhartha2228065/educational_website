import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquareText,
  X,
  Send,
  Sparkles,
  RotateCcw,
  ArrowUpRight,
} from "lucide-react";
import logo from "../../assets/hero1.jpg";
import {
  QUICK_REPLIES,
  WELCOME_MESSAGE,
  getAssistantReply,
} from "../../utils/chatAssistant";

const STORAGE_KEY = "lp_chat_history_v1";

const loadHistory = () => {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Ignore storage errors
  }
  return [WELCOME_MESSAGE];
};

// Lightweight safe renderer for **bold** and line breaks (no dangerouslySetInnerHTML)
const FormattedText = ({ text }) => {
  const lines = String(text || "").split("\n");
  return (
    <div className="space-y-1.5">
      {lines.map((line, i) => {
        if (!line.trim()) return <div key={i} className="h-1" />;
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        return (
          <p key={i} className="leading-relaxed">
            {parts.map((part, j) => {
              if (part.startsWith("**") && part.endsWith("**")) {
                return (
                  <strong key={j} className="font-semibold text-ink">
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              return <span key={j}>{part}</span>;
            })}
          </p>
        );
      })}
    </div>
  );
};

const ChatWidget = ({ hiddenOnMobile = false }) => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(loadHistory);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [modeLabel, setModeLabel] = useState("Smart Guide");
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-20)));
    } catch {
      // Ignore storage errors
    }
  }, [messages]);

  useEffect(() => {
    if (open) {
      setTimeout(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
        inputRef.current?.focus();
      }, 100);
    }
  }, [open, messages, isTyping]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const sendMessage = async (rawText, { preferSmart = false } = {}) => {
    const trimmed = rawText.trim();
    if (!trimmed || isTyping) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setIsTyping(true);

    const [reply] = await Promise.all([
      getAssistantReply(nextHistory, trimmed, { preferSmart }),
      new Promise((r) => setTimeout(r, preferSmart ? 220 : 120)),
    ]);

    if (reply.source === "ai") {
      setModeLabel("AI Live");
    }

    setMessages((prev) => [
      ...prev,
      {
        id: `a-${Date.now()}`,
        role: "assistant",
        text: reply.text,
        actions: reply.actions || [],
        source: reply.source,
      },
    ]);
    setIsTyping(false);
  };

  const handleAction = (action) => {
    if (action.href) {
      window.open(action.href, "_blank", "noopener,noreferrer");
      return;
    }
    if (action.to) {
      if (action.to.startsWith("/#")) {
        const hash = action.to.slice(2);
        navigate("/");
        setTimeout(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
        }, 120);
      } else {
        navigate(action.to);
      }
      setOpen(false);
    }
  };

  const resetChat = () => {
    setMessages([WELCOME_MESSAGE]);
    sessionStorage.removeItem(STORAGE_KEY);
  };

  return (
    <div
      className={`fixed bottom-[calc(5.85rem+env(safe-area-inset-bottom))] right-4 md:bottom-6 md:right-6 z-50 print:hidden flex flex-col items-end transition-opacity duration-200 ${
        hiddenOnMobile ? "opacity-0 pointer-events-none md:opacity-100 md:pointer-events-auto" : "opacity-100"
      }`}
    >
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-forest-950/45 backdrop-blur-[2px] sm:hidden"
          />
        )}
      </AnimatePresence>

      {/* Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Learners Point Assistant"
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-50 mb-0 flex h-[82dvh] w-full flex-col overflow-hidden rounded-t-3xl rounded-b-none border border-ink/10 border-b-0 bg-canvas shadow-editorial-lg sm:static sm:z-auto sm:mb-3 sm:h-[min(78vh,560px)] sm:w-[min(calc(100vw-2rem),390px)] sm:rounded-3xl sm:border-b"
          >
            {/* Mobile Drag Handle Indicator */}
            <div className="flex justify-center bg-forest-950 pt-2.5 sm:hidden">
              <span className="h-1 w-10 rounded-full bg-white/25" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between gap-3 bg-forest-950 px-5 py-3.5 sm:py-4 text-canvas">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-brass-400/50 bg-white">
                  <img
                    src={logo}
                    alt="Learners Point"
                    className="h-full w-full object-cover scale-110"
                  />
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-forest-950 bg-emerald-400" />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-lg font-medium leading-tight text-canvas">
                    LP Assistant
                  </p>
                  <p className="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.15em] text-brass-300">
                    <Sparkles className="h-3 w-3" />
                    <span>{modeLabel} · Hybrid</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={resetChat}
                  aria-label="Reset conversation"
                  title="Reset chat"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-canvas/70 transition-colors hover:bg-white/10 hover:text-canvas"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat assistant"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-canvas/70 transition-colors hover:bg-white/10 hover:text-canvas"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 bg-canvas paper-texture">
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                  >
                    <div
                      className={`max-w-[86%] rounded-2xl px-4 py-3 text-[13.5px] shadow-sm ${
                        isUser
                          ? "rounded-br-sm bg-forest-700 text-canvas"
                          : "rounded-bl-sm border border-ink/[0.08] bg-white text-ink-secondary"
                      }`}
                    >
                      {isUser ? (
                        <p className="leading-relaxed">{msg.text}</p>
                      ) : (
                        <FormattedText text={msg.text} />
                      )}
                    </div>

                    {/* Interactive Action Chips */}
                    {!isUser && msg.actions && msg.actions.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5 max-w-[90%]">
                        {msg.actions.map((action) => (
                          <button
                            key={action.label}
                            type="button"
                            onClick={() => handleAction(action)}
                            className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition-all ${
                              action.primary
                                ? "bg-forest-700 text-canvas hover:bg-forest-800"
                                : "border border-ink/15 bg-white text-ink hover:border-forest-700/35 hover:text-forest-800"
                            }`}
                          >
                            <span>{action.label}</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex items-start">
                  <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-ink/[0.08] bg-white px-4 py-3 shadow-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-forest-700/60 animate-bounce [animation-delay:0ms]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-forest-700/60 animate-bounce [animation-delay:120ms]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-forest-700/60 animate-bounce [animation-delay:240ms]" />
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Quick Reply Chips */}
            <div className="border-t border-ink/[0.07] bg-white/80 px-3 py-2.5 overflow-x-auto no-scrollbar">
              <div className="flex w-max gap-1.5">
                {QUICK_REPLIES.map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    disabled={isTyping}
                    onClick={() => sendMessage(chip.prompt, { preferSmart: true })}
                    className="whitespace-nowrap rounded-full border border-forest-700/15 bg-forest-50/70 px-3 py-1.5 text-[11px] font-semibold text-forest-800 transition-colors hover:bg-forest-100 disabled:opacity-50"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 border-t border-ink/[0.08] bg-white px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:pb-3"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about fees, batches, Smart Class..."
                maxLength={400}
                className="flex-1 rounded-full border border-ink/10 bg-canvas/70 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-forest-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-700/15"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest-700 text-canvas transition-all hover:bg-forest-800 disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Launcher Pill */}
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        aria-label={open ? "Close chat assistant" : "Open Learners Point Assistant"}
        className="group inline-flex h-12 w-12 sm:h-auto sm:w-auto items-center justify-center gap-2.5 rounded-full border border-brass-400/40 bg-forest-950 p-0 sm:px-5 sm:py-3.5 text-canvas shadow-editorial-lg transition-colors hover:bg-forest-900"
      >
        <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-brass-400/20 text-brass-300">
          {open ? (
            <X className="h-4 w-4" />
          ) : (
            <MessageSquareText className="h-4 w-4" />
          )}
          {!open && (
            <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-forest-950" />
          )}
        </span>
        <span className="hidden sm:inline text-sm font-semibold tracking-tight">
          {open ? "Close" : "Ask LP Assistant"}
        </span>
      </motion.button>
    </div>
  );
};

export default ChatWidget;
