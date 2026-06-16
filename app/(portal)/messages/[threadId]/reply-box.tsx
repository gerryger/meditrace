"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ReplyBox() {
  const [body, setBody] = useState("");

  function handleSend() {
    if (!body.trim()) {
      toast.error("Please write a message before sending.");
      return;
    }
    toast.success("Message sent");
    setBody("");
  }

  return (
    <div className="space-y-3">
      <Label htmlFor="reply" className="text-sm font-medium">
        Reply
      </Label>
      <Textarea
        id="reply"
        value={body}
        onChange={(event) => setBody(event.target.value)}
        placeholder="Write a reply to your care team…"
        className="min-h-[120px] rounded-xl"
      />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          Messages are typically reviewed within 2 business days.
        </p>
        <Button onClick={handleSend} className="gap-2 sm:w-auto">
          <Send className="size-4" /> Send
        </Button>
      </div>
    </div>
  );
}
