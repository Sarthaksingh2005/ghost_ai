"use client";

import { EditorNavbar } from "@/components/editor/editor-navbar";
import { ProjectSidebar } from "@/components/editor/project-sidebar";
import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

import { useProjectActions, ProjectItem } from "@/hooks/use-project-actions";
import { CreateProjectDialog } from "@/components/editor/dialogs/create-project-dialog";
import { RenameProjectDialog } from "@/components/editor/dialogs/rename-project-dialog";
import { DeleteProjectDialog } from "@/components/editor/dialogs/delete-project-dialog";

interface EditorClientProps {
  myProjects: ProjectItem[];
  sharedProjects: ProjectItem[];
  userId: string;
  activeProject?: ProjectItem;
}

export function EditorClient({ myProjects, sharedProjects, activeProject }: EditorClientProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  const actions = useProjectActions();

  return (
    <div className="flex h-screen flex-col bg-background text-foreground overflow-hidden">
      <EditorNavbar
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        activeProjectName={activeProject?.name}
      />

      <div className="relative flex flex-1 overflow-hidden">
        <ProjectSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          onOpenCreate={actions.openCreateDialog}
          onOpenRename={actions.openRenameDialog}
          onOpenDelete={actions.openDeleteDialog}
          myProjects={myProjects}
          sharedProjects={sharedProjects}
        />

        <main className="flex flex-1 items-center justify-center p-6">
          {activeProject ? (
            <div className="flex flex-col items-center text-center space-y-4">
              <h2 className="text-xl font-semibold tracking-tight">
                {activeProject.name} Workspace
              </h2>
              <p className="text-sm text-muted-foreground">
                Collaborative canvas will be implemented here.
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center text-center space-y-6 max-w-md">
              <div className="space-y-2">
                <h2 className="text-2xl font-semibold tracking-tight">
                  Create a project or open an existing one
                </h2>
                <p className="text-muted-foreground">
                  Start a new architecture workspace, or choose a project from the sidebar.
                </p>
              </div>
              
              <Button onClick={actions.openCreateDialog} className="gap-2">
                <Plus className="h-4 w-4" />
                New Project
              </Button>
            </div>
          )}
        </main>
      </div>

      {/* Dialogs */}
      <CreateProjectDialog
        open={actions.createOpen}
        onOpenChange={actions.setCreateOpen}
        projectName={actions.createName}
        setProjectName={actions.setCreateName}
        projectSlug={actions.createRoomId}
        isSubmitting={actions.isLoading}
        onSubmit={actions.createProjectAction}
      />
      <RenameProjectDialog
        open={actions.renameOpen}
        onOpenChange={actions.setRenameOpen}
        project={actions.renameProject}
        projectName={actions.renameName}
        setProjectName={actions.setRenameName}
        isSubmitting={actions.isLoading}
        onSubmit={actions.renameProjectAction}
      />
      <DeleteProjectDialog
        open={actions.deleteOpen}
        onOpenChange={actions.setDeleteOpen}
        project={actions.deleteProject}
        isSubmitting={actions.isLoading}
        onSubmit={(e) => actions.deleteProjectAction(e, activeProject?.id)}
      />
    </div>
  );
}
