import Link from "next/link";
import { ChevronRight, MessageSquare, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { EmptyState } from "@/components/shared/empty-state";
import { messageThreads, unreadMessageCount } from "@/lib/dummy-data";
import { relativeTime } from "@/lib/format";
import { cn } from "@/lib/utils";

export default function MessagesPage() {
  const threads = [...messageThreads].sort(
    (a, b) => +new Date(b.lastMessageAt) - +new Date(a.lastMessageAt),
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Messages"
        icon={MessageSquare}
        description={
          unreadMessageCount > 0
            ? `You have ${unreadMessageCount} unread ${
                unreadMessageCount === 1 ? "message" : "messages"
              } from your care team.`
            : "Securely message your care team. Replies are usually within 2 business days."
        }
      >
        <Button asChild className="gap-2">
          <Link href="/messages/new">
            <Plus className="size-4" /> New message
          </Link>
        </Button>
      </PageHeader>

      {threads.length === 0 ? (
        <EmptyState
          icon={MessageSquare}
          title="No messages yet"
          description="Start a conversation with your care team and it will appear here."
          action={
            <Button asChild className="gap-2">
              <Link href="/messages/new">
                <Plus className="size-4" /> New message
              </Link>
            </Button>
          }
        />
      ) : (
        <Card className="overflow-hidden">
          <CardContent className="divide-y divide-border p-0">
            {threads.map((thread) => (
              <Link
                key={thread.id}
                href={`/messages/${thread.id}`}
                className={cn(
                  "flex items-start gap-4 px-5 py-4 transition-colors hover:bg-muted/40",
                  thread.unread && "bg-primary/[0.03]",
                )}
              >
                {/* Unread indicator (keeps fixed width so rows stay aligned) */}
                <span className="mt-2 flex size-2 shrink-0">
                  {thread.unread && (
                    <span
                      className="size-2 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                  )}
                  <span className="sr-only">{thread.unread ? "Unread" : "Read"}</span>
                </span>

                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <p
                      className={cn(
                        "truncate text-foreground",
                        thread.unread ? "font-semibold" : "font-medium",
                      )}
                    >
                      {thread.subject}
                    </p>
                    <StatusBadge tone={thread.unread ? "primary" : "neutral"}>
                      {thread.department}
                    </StatusBadge>
                  </div>
                  <p className="truncate text-sm text-muted-foreground">
                    {thread.preview}
                  </p>
                </div>

                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  <span
                    className={cn(
                      "whitespace-nowrap text-xs tabular-nums",
                      thread.unread
                        ? "font-medium text-foreground"
                        : "text-muted-foreground",
                    )}
                  >
                    {relativeTime(thread.lastMessageAt)}
                  </span>
                  <ChevronRight className="size-4 text-muted-foreground" />
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
