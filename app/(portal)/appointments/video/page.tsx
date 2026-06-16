"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  ArrowLeft,
  Loader2,
  Mic,
  MicOff,
  PhoneOff,
  Video,
  VideoOff,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/shared/status-badge";
import { patient } from "@/lib/dummy-data";
import { initials } from "@/lib/format";

const PROVIDER_NAME = "Dr. Amelia Tan";

export default function VideoVisitPage() {
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);

  function toggleMic() {
    setMicOn((prev) => {
      const next = !prev;
      toast(next ? "Microphone on" : "Microphone muted");
      return next;
    });
  }

  function toggleCam() {
    setCamOn((prev) => {
      const next = !prev;
      toast(next ? "Camera on" : "Camera off");
      return next;
    });
  }

  function endCall() {
    toast.success("You left the waiting room.");
  }

  return (
    <div className="space-y-6">
      <div>
        <Button asChild variant="ghost" size="sm" className="-ml-2 gap-1 text-muted-foreground">
          <Link href="/appointments">
            <ArrowLeft className="size-4" />
            Back to appointments
          </Link>
        </Button>
      </div>

      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">Video visit</h1>
        <p className="text-sm text-muted-foreground">
          Telehealth — Nutrition Counseling with {PROVIDER_NAME}
        </p>
      </div>

      {/* Video stage */}
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-foreground text-background shadow">
        <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
          <Loader2 className="size-8 animate-spin text-background/70" />
          <div className="space-y-1">
            <p className="font-heading text-lg font-semibold">Waiting for your provider…</p>
            <p className="text-sm text-background/70">
              {PROVIDER_NAME} will join shortly. Please keep this window open.
            </p>
          </div>
          <StatusBadge tone="warning" dot>
            Connecting
          </StatusBadge>
        </div>

        {/* Self-view thumbnail */}
        <div className="absolute bottom-4 right-4 flex w-32 flex-col items-center gap-2 rounded-xl border border-background/20 bg-background/10 p-3 backdrop-blur sm:w-40">
          <Avatar className="size-12">
            <AvatarImage src={patient.avatarUrl} alt={`${patient.firstName} ${patient.lastName}`} />
            <AvatarFallback>{initials(`${patient.firstName} ${patient.lastName}`)}</AvatarFallback>
          </Avatar>
          <span className="text-xs font-medium">You</span>
          {!micOn && (
            <span className="flex items-center gap-1 text-[0.7rem] text-background/70">
              <MicOff className="size-3" />
              Muted
            </span>
          )}
        </div>
      </div>

      {/* Control bar */}
      <div className="flex items-center justify-center gap-3">
        <Button
          variant={micOn ? "secondary" : "outline"}
          size="icon"
          className="size-12 rounded-full"
          aria-label={micOn ? "Mute microphone" : "Unmute microphone"}
          aria-pressed={!micOn}
          onClick={toggleMic}
        >
          {micOn ? <Mic className="size-5" /> : <MicOff className="size-5" />}
        </Button>
        <Button
          variant={camOn ? "secondary" : "outline"}
          size="icon"
          className="size-12 rounded-full"
          aria-label={camOn ? "Turn off camera" : "Turn on camera"}
          aria-pressed={!camOn}
          onClick={toggleCam}
        >
          {camOn ? <Video className="size-5" /> : <VideoOff className="size-5" />}
        </Button>
        <Button
          variant="destructive"
          size="icon"
          className="size-12 rounded-full"
          aria-label="End call"
          onClick={endCall}
        >
          <PhoneOff className="size-5" />
        </Button>
      </div>
    </div>
  );
}
