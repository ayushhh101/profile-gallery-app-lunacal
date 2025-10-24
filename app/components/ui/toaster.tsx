"use client";

// Re-export the Toaster implementation located in root `components/ui/sonner.tsx`.
// We keep this small wrapper so imports targeting `@/components/ui/toaster` work
// (the app-level path) while the actual implementation lives under /components.
import { Toaster as SonnerToaster } from "../../../components/ui/sonner";
import type { ToasterProps } from "sonner";

export const Toaster = ({ ...props }: ToasterProps) => {
	return <SonnerToaster {...props} />;
};
