"use client";

import { CheckCircle, Ticket } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type EscalationConfirmProps = {
  open: boolean;
  confirmed: boolean;
  ticketId: string;
  onConfirm: () => void;
  onClose: () => void;
};

export function EscalationConfirm({
  open,
  confirmed,
  ticketId,
  onConfirm,
  onClose,
}: EscalationConfirmProps) {
  if (confirmed) {
    return (
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-md rounded-2xl">
          <DialogHeader>
            <div className="flex items-center justify-center size-12 rounded-full bg-success/10 mx-auto mb-2">
              <CheckCircle className="size-6 text-success" strokeWidth={1.5} />
            </div>
            <DialogTitle className="text-center">Ticket Created</DialogTitle>
            <DialogDescription className="text-center">
              A Corvalent support engineer has been notified.
            </DialogDescription>
          </DialogHeader>

          <div className="rounded-xl border border-border bg-muted p-4 space-y-2.5 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Ticket ID</span>
              <div className="flex items-center gap-1.5">
                <Ticket className="size-3.5 text-muted-foreground" strokeWidth={1.5} />
                <span className="font-mono font-medium">{ticketId}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Status</span>
              <Badge className="bg-warning/10 text-warning border-warning/20 text-xs rounded-full">
                Open
              </Badge>
            </div>
            <div className="flex items-start justify-between gap-4">
              <span className="text-muted-foreground shrink-0">Context sent</span>
              <span className="text-right text-foreground">
                Full conversation summary attached to ticket
              </span>
            </div>
          </div>

          <p className="text-xs text-center text-muted-foreground">
            The engineer will have your complete conversation history.
            You will not need to repeat yourself.
          </p>

          <DialogFooter>
            <Button onClick={onClose} className="w-full rounded-lg bg-primary hover:bg-primary/90">
              Done
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md rounded-2xl">
        <DialogHeader>
          <DialogTitle>Connect with a support engineer?</DialogTitle>
          <DialogDescription>
            Your conversation summary will be attached to the ticket so the
            engineer has full context before they respond.
          </DialogDescription>
        </DialogHeader>

        <div className="rounded-xl border border-border bg-muted p-4 text-sm space-y-1.5">
          <p className="font-medium text-foreground">What gets shared:</p>
          <ul className="space-y-1 text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              Your full conversation with the AI assistant
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              The questions asked and answers provided
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              Any source documents referenced
            </li>
          </ul>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose} className="rounded-lg">
            Cancel
          </Button>
          <Button onClick={onConfirm} className="rounded-lg bg-primary hover:bg-primary/90">
            Yes, connect me
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
