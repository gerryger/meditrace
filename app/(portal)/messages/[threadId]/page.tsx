import Link from "next/link";
import { ArrowLeft, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/shared/status-badge";
import { EmptyState } from "@/components/shared/empty-state";
import { getThreadById } from "@/lib/dummy-data";
import { formatDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import { ReplyBox } from "./reply-box";

export default function ThreadPage({
  params,
}: {
  params: { threadId: string };
}) {
  const thread = getThreadById(params.threadId);

  const backLink = (
    <Link
      href="/messages"
      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      <ArrowLeft className="size-4" /> Back to messages
    </Link>
  );

  if (!thread) {
    return (
      <div className="space-y-6">
        {backLink}
        <EmptyState
          icon={MessageSquare}
          title="Conversation not found"
          description="This message thread may have been removed or the link is incorrect."
          action={
            <Button asChild>
              <Link href="/messages">Back to messages</Link>
            </Button>
          }
        />
      </div>
    );
  }

  const messages = [...thread.messages].sort(
    (a, b) => +new Date(a.sentAt) - +new Date(b.sentAt),
  );

  return (
    <div className="space-y-6">
      {backLink}

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
          {thread.subject}
        </h1>
        <StatusBadge tone="primary">{thread.department}</StatusBadge>
      </div>

      <Card>
        <CardContent className="space-y-5 py-6">
          {messages.map((message) => {
            const isPatient = message.sender === "patient";
            return (
              <div
                key={message.id}
                className={cn(
                  "flex flex-col gap-1.5",
                  isPatient ? "items-end" : "items-start",
                )}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[75%]",
                    isPatient
                      ? "rounded-br-sm bg-primary text-primary-foreground"
                      : "rounded-bl-sm bg-muted text-foreground",
                  )}
                >
                  {message.body}
                </div>
                <p
                  className={cn(
                    "px-1 text-xs text-muted-foreground",
                    isPatient ? "text-right" : "text-left",
                  )}
                >
                  <span className="font-medium text-foreground">
                    {message.senderName}
                  </span>{" "}
                  · {formatDateTime(message.sentAt)}
                </p>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="py-6">
          <ReplyBox />
        </CardContent>
      </Card>
    </div>
  );
}
