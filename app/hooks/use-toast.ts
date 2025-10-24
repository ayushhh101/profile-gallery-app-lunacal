
"use client";

import { toast as sonnerToast } from "sonner";

function customToast(options: { title?: string; description?: string } | string) {
  if (typeof options === "string") {
    return sonnerToast(options);
  }
  
  if (options && typeof options === "object") {
    const { title, description } = options;
    if (title && description) {
      return sonnerToast(title, { description });
    } else if (title) {
      return sonnerToast(title);
    } else if (description) {
      return sonnerToast(description);
    }
  }
  
  return sonnerToast("Notification");
}

export function useToast() {
  return { toast: customToast };
}