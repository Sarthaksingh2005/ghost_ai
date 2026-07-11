import { Lock } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function AccessDenied() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 text-center">
      <div className="flex max-w-sm flex-col items-center gap-4 rounded-lg border border-border bg-card p-8 shadow-sm">
        <Lock className="h-10 w-10 text-muted-foreground" />
        <h2 className="text-xl font-semibold text-foreground">Access Denied</h2>
        <p className="text-sm text-muted-foreground">
          You don&apos;t have permission to access this project, or it doesn&apos;t exist.
        </p>
        <Link href="/editor" className="mt-4">
          <Button>Return to Dashboard</Button>
        </Link>
      </div>
    </div>
  );
}
