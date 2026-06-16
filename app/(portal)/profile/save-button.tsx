"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function SaveButton({
  label = "Save changes",
  message = "Profile updated",
}: {
  label?: string;
  message?: string;
}) {
  return <Button onClick={() => toast.success(message)}>{label}</Button>;
}
