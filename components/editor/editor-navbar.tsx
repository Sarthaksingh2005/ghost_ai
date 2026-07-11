"use client";

import { Button } from "@/components/ui/button";
import { PanelLeftClose, PanelLeftOpen, Share, Bot } from "lucide-react";
import { UserButton } from "@clerk/nextjs";

interface EditorNavbarProps {
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  onToggleRightSidebar?: () => void;
  onOpenShare?: () => void;
  activeProjectName?: string;
}

export function EditorNavbar({
  isSidebarOpen,
  onToggleSidebar,
  onToggleRightSidebar,
  onOpenShare,
  activeProjectName,
}: EditorNavbarProps) {
  return (
    <header className="flex h-14 w-full items-center justify-between border-b border-white/5 bg-[#080809]/80 backdrop-blur-xl px-4 relative z-50 shadow-sm">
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
      <div className="flex items-center gap-3">
        {activeProjectName && (
          <>
            <Button variant="outline" size="sm" onClick={onOpenShare} aria-label="Share project" className="gap-2 h-8">
              <Share className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Share</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-foreground"
              aria-label="Toggle AI Chat"
              onClick={onToggleRightSidebar}
            >
              <Bot className="h-4 w-4" />
            </Button>
            <div className="h-4 w-px bg-border mx-1" />
          </>
        )}
        <UserButton />
      </div>
    </header>
  );
}
