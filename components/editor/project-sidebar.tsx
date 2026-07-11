"use client";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { FolderKanban, Plus, X, MoreVertical, Edit2, Trash2 } from "lucide-react";
import { ProjectItem } from "@/hooks/use-project-actions";
import { useRouter } from "next/navigation";

interface ProjectSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCreate: () => void;
  onOpenRename: (project: ProjectItem) => void;
  onOpenDelete: (project: ProjectItem) => void;
  myProjects: ProjectItem[];
  sharedProjects: ProjectItem[];
  activeProjectId?: string;
}

export function ProjectSidebar({
  isOpen,
  onClose,
  onOpenCreate,
  onOpenRename,
  onOpenDelete,
  myProjects,
  sharedProjects,
  activeProjectId,
}: ProjectSidebarProps) {
  const router = useRouter();

  const renderProjectList = (projects: ProjectItem[], isOwner: boolean) => {
    if (projects.length === 0) {
      return (
        <div className="flex flex-1 flex-col items-center justify-center rounded-lg border border-dashed border-border p-6 text-center mt-4">
          <FolderKanban className="mb-3 h-8 w-8 text-muted-foreground" />
          <h3 className="text-sm font-medium text-foreground">No projects found</h3>
        </div>
      );
    }

    return (
      <div className="flex flex-col gap-1 w-full mt-4">
        {projects.map((p) => (
          <div 
            key={p.id} 
            className={cn(
              "flex items-center justify-between group rounded-md p-2 cursor-pointer transition-colors",
              activeProjectId === p.id
                ? "bg-primary/10 text-primary"
                : "hover:bg-muted/50 text-foreground"
            )}
            onClick={() => router.push(`/editor/${p.id}`)}
          >
            <div className="flex items-center gap-3 truncate">
              <FolderKanban className={cn("h-4 w-4", activeProjectId === p.id ? "text-primary" : "text-muted-foreground")} />
              <span className="text-sm font-medium truncate">{p.name}</span>
            </div>
            {isOwner && (
              <div className="flex items-center gap-1 opacity-50 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className={cn("h-7 w-7", activeProjectId === p.id ? "text-primary hover:text-primary" : "text-muted-foreground hover:text-foreground")}
                  onClick={(e) => { e.stopPropagation(); onOpenRename(p); }}
                  title="Rename Project"
                >
                  <Edit2 className="h-3.5 w-3.5" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-7 w-7 text-destructive hover:text-destructive hover:bg-destructive/10"
                  onClick={(e) => { e.stopPropagation(); onOpenDelete(p); }}
                  title="Delete Project"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <>
      {/* Optional invisible backdrop to click to close */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          "fixed bottom-0 left-0 top-14 z-40 flex w-80 flex-col border-r border-white/10 bg-[#111114]/80 backdrop-blur-xl text-foreground transition-transform duration-300 ease-in-out",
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

          <TabsContent value="my-projects" className="flex flex-1 flex-col data-[state=inactive]:hidden">
            {renderProjectList(myProjects, true)}
          </TabsContent>

          <TabsContent value="shared" className="flex flex-1 flex-col data-[state=inactive]:hidden">
            {renderProjectList(sharedProjects, false)}
          </TabsContent>
        </Tabs>

        {/* Action Button at the Bottom */}
        <div className="border-t border-border p-4">
          <Button className="w-full justify-center gap-2" size="default" onClick={onOpenCreate}>
            <Plus className="h-4 w-4" />
            New Project
          </Button>
        </div>
      </aside>
    </>
  );
}
