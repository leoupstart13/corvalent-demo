import { BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Message } from "@/lib/poc-data";

type ChatMessageProps = {
  message: Message;
  onEscalate?: () => void;
};

export function ChatMessage({ message, onEscalate }: ChatMessageProps) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-primary text-primary-foreground px-4 py-2.5 text-sm">
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1.5 max-w-[88%]">
      <div
        className={cn(
          "rounded-2xl rounded-tl-sm px-4 py-3 text-sm leading-relaxed",
          message.guardrail
            ? "bg-warning/10 border border-warning/20 text-foreground"
            : "bg-muted text-foreground"
        )}
      >
        {/* Render newlines and code blocks */}
        {message.content.split("\n").map((line, i) => {
          if (line.startsWith("```")) return null;
          if (line.match(/^\d+\./)) {
            return (
              <div key={i} className="flex gap-2 mb-1">
                <span className="shrink-0 font-medium text-primary">
                  {line.match(/^(\d+\.)/)?.[1]}
                </span>
                <span>{line.replace(/^\d+\.\s*/, "")}</span>
              </div>
            );
          }
          if (line.startsWith("- ")) {
            return (
              <div key={i} className="flex gap-2 mb-1">
                <span className="shrink-0 text-primary">•</span>
                <span>{line.slice(2)}</span>
              </div>
            );
          }
          if (line.includes("**")) {
            const parts = line.split(/\*\*(.*?)\*\*/g);
            return (
              <p key={i} className="mb-1 last:mb-0">
                {parts.map((part, j) =>
                  j % 2 === 1 ? (
                    <strong key={j} className="font-semibold">
                      {part}
                    </strong>
                  ) : (
                    part
                  )
                )}
              </p>
            );
          }
          if (line.startsWith("`") && line.endsWith("`")) {
            return (
              <code
                key={i}
                className="block my-1 px-3 py-2 bg-background rounded-md font-mono text-xs border border-border"
              >
                {line.replace(/`/g, "")}
              </code>
            );
          }
          return line ? (
            <p key={i} className="mb-1 last:mb-0">
              {line}
            </p>
          ) : (
            <br key={i} />
          );
        })}
      </div>

      {/* Source citation */}
      {message.sourceRef && (
        <div className="flex items-center gap-1.5 px-1">
          <BookOpen className="size-3 text-muted-foreground" strokeWidth={1.5} />
          <span className="text-xs text-muted-foreground">{message.sourceRef}</span>
        </div>
      )}

      {/* Confidence badge */}
      {message.confidence !== undefined && message.confidence < 0.65 && (
        <div className="flex items-center gap-2 px-1">
          <Badge variant="outline" className="text-xs text-warning border-warning/30">
            Low confidence
          </Badge>
        </div>
      )}

      {/* Escalation offer */}
      {message.isEscalationOffer && onEscalate && (
        <button
          onClick={onEscalate}
          className="mt-1 self-start text-xs font-medium text-primary border border-primary/30 rounded-lg px-3 py-1.5 hover:bg-primary/5 transition-colors"
        >
          Connect me with a support engineer →
        </button>
      )}
    </div>
  );
}
