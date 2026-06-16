"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ProviderNote() {
  const [note, setNote] = useState("");

  function handleSend() {
    if (!note.trim()) {
      toast.error("Please write a note before sending.");
      return;
    }
    toast.success("Note sent to the patient's care team");
    setNote("");
  }

  return (
    <div className="space-y-3">
      <Label htmlFor="provider-note" className="text-sm font-medium">
        Leave a note for the care team
      </Label>
      <Textarea
        id="provider-note"
        value={note}
        onChange={(event) => setNote(event.target.value)}
        placeholder="Share observations, recommendations, or follow-up instructions…"
        className="min-h-[120px] rounded-xl"
      />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          Your note is sent to the patient's care team. You cannot edit the record.
        </p>
        <Button onClick={handleSend} className="gap-2 sm:w-auto">
          <Send className="size-4" /> Send note
        </Button>
      </div>
    </div>
  );
}
