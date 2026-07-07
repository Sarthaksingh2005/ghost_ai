"use client";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { FolderKanban, Plus, X } from "lucide-react";

interface ProjectSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
  return (
    <>
      {/* Optional invisible backdrop to click to close */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/10 backdrop-blur-xs md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          "fixed bottom-0 left-0 top-14 z-40 flex w-80 flex-col border-r border-border bg-card text-card-foreground transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border p-4">
          <h2 className="text-sm font-semibold tracking-wider uppercase text-foreground">
            Projects
          </h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-8 w-8 text-muted-foreground hover:text-foreground"
            aria-label="Close project panel"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="my-projects" className="flex flex-1 flex-col p-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="my-projects">My Projects</TabsTrigger>
            <TabsTrigger value="shared">Shared</TabsTrigger>
          </TabsList>

          <TabsContent
            value="my-projects"
            className="mt-4 flex flex-1 flex-col items-center justify-center rounded-lg border border-dashed border-border p-6 text-center"
          >
            <FolderKanban className="mb-3 h-8 w-8 text-muted-foreground" />
            <h3 className="text-sm font-medium text-foreground">No projects found</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Create your first project to get started.
            </p>
          </TabsContent>

          <TabsContent
            value="shared"
            className="mt-4 flex flex-1 flex-col items-center justify-center rounded-lg border border-dashed border-border p-6 text-center"
          >
            <FolderKanban className="mb-3 h-8 w-8 text-muted-foreground" />
            <h3 className="text-sm font-medium text-foreground">No shared projects</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Projects shared with you will appear here.
            </p>
          </TabsContent>
        </Tabs>

        {/* Action Button at the Bottom */}
        <div className="border-t border-border p-4">
          <Button className="w-full justify-center gap-2" size="default">
            <Plus className="h-4 w-4" />
            New Project
          </Button>
        </div>
      </aside>
    </>
  );
}
