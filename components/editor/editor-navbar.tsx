"use client";

import { Button } from "@/components/ui/button";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { UserButton } from "@clerk/nextjs";

interface EditorNavbarProps {
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  activeProjectName?: string;
}

export function EditorNavbar({
  isSidebarOpen,
  onToggleSidebar,
  activeProjectName,
}: EditorNavbarProps) {
  return (
    <header className="flex h-14 w-full items-center justify-between border-b border-border bg-background px-4">
      {/* Left Section */}
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleSidebar}
          aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
          className="h-9 w-9 text-muted-foreground hover:text-foreground"
        >
          {isSidebarOpen ? (
            <PanelLeftClose className="h-5 w-5" />
          ) : (
            <PanelLeftOpen className="h-5 w-5" />
          )}
        </Button>
        <span className="font-mono text-sm font-semibold tracking-wider text-foreground">
          GHOST.AI
        </span>
      </div>

      {/* Center Section */}
      <div className="flex items-center justify-center">
        <span className="text-xs font-medium text-muted-foreground">
          {activeProjectName || "Workspace"}
        </span>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2">
        <UserButton />
      </div>
    </header>
  );
}
