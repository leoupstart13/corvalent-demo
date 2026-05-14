"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Bot } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { ChatMessage } from "@/components/demo/chat-message";
import { EscalationConfirm } from "@/components/demo/escalation-confirm";
import { matchExchange } from "@/lib/poc-data";
import type { Message } from "@/lib/poc-data";

let messageIdCounter = 0;
function newId() {
  return `msg-${++messageIdCounter}`;
}

const WELCOME: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi — I'm Corvalent's technical support assistant. I can answer questions about the XT-2000, IoTG-500, PLCLink 9000, and CorGrid Hub using the official product documentation. What can I help you with?",
  timestamp: new Date(),
};

export function ChatWidget() {
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [escalationOpen, setEscalationOpen] = useState(false);
  const [escalationConfirmed, setEscalationConfirmed] = useState(false);
  const [ticketId] = useState(
    () => `ESC-${String(Math.floor(Math.random() * 900) + 100).padStart(4, "0")}`
  );
  const [escalated, setEscalated] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  function addUserMessage(content: string) {
    const msg: Message = {
      id: newId(),
      role: "user",
      content,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, msg]);
    return msg;
  }

  function addAssistantMessage(msg: Omit<Message, "id" | "role" | "timestamp">) {
    const full: Message = {
      ...msg,
      id: newId(),
      role: "assistant",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, full]);
  }

  async function handleSend() {
    const text = input.trim();
    if (!text || isTyping || escalated) return;
    setInput("");
    addUserMessage(text);
    setIsTyping(true);

    const exchange = matchExchange(text);
    const delay = 800 + Math.random() * 600;

    await new Promise((r) => setTimeout(r, delay));
    setIsTyping(false);

    addAssistantMessage({
      content: exchange.response,
      sourceRef: exchange.sourceRef || undefined,
      confidence: exchange.confidence,
      isEscalationOffer: !!exchange.escalate && !escalated,
      guardrail: exchange.guardrail,
    });
  }

  function handleEscalate() {
    setEscalationOpen(true);
  }

  function confirmEscalation() {
    setEscalationConfirmed(true);
    setEscalated(true);
    addAssistantMessage({
      content: `Ticket **${ticketId}** has been created. A Corvalent support engineer will follow up with your full conversation history attached. You will not need to repeat yourself.`,
    });
  }

  return (
    <div className="flex flex-col h-full">
      {/* Chat header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-border bg-surface">
        <div className="flex items-center justify-center size-8 rounded-full bg-primary">
          <Bot className="size-4 text-primary-foreground" strokeWidth={1.5} />
        </div>
        <div>
          <div className="text-sm font-semibold text-foreground">Corvalent Support</div>
          <div className="flex items-center gap-1.5">
            <div className="size-1.5 rounded-full bg-success" />
            <span className="text-xs text-muted-foreground">AI assistant · online</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 px-4 py-4">
        <div className="space-y-4">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} onEscalate={handleEscalate} />
          ))}

          {isTyping && (
            <div className="flex gap-2 max-w-[60px]">
              <div className="flex items-center gap-1 bg-muted rounded-2xl rounded-tl-sm px-4 py-3">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="size-1.5 rounded-full bg-muted-foreground/50 animate-bounce"
                    style={{ animationDelay: `${i * 150}ms` }}
                  />
                ))}
              </div>
            </div>
          )}

          {escalated && !isTyping && (
            <p className="text-xs text-center text-muted-foreground py-2">
              This conversation has been escalated. The session is now read-only.
            </p>
          )}

          <div ref={bottomRef} />
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="px-4 py-3 border-t border-border bg-surface">
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder={escalated ? "Session escalated" : "Ask a technical question…"}
            disabled={escalated || isTyping}
            className="flex-1 text-sm px-4 py-2.5 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary disabled:opacity-50 disabled:cursor-not-allowed"
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isTyping || escalated}
            size="sm"
            className="rounded-lg bg-primary hover:bg-primary/90 shrink-0"
          >
            <Send className="size-4" strokeWidth={1.5} />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2 text-center">
          Answers are sourced from Corvalent product documentation.
        </p>
      </div>

      <EscalationConfirm
        open={escalationOpen}
        confirmed={escalationConfirmed}
        ticketId={ticketId}
        onConfirm={confirmEscalation}
        onClose={() => {
          setEscalationOpen(false);
        }}
      />
    </div>
  );
}
