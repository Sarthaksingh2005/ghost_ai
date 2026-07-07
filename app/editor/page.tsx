"use client";

import { EditorNavbar } from "@/components/editor/editor-navbar";
import { ProjectSidebar } from "@/components/editor/project-sidebar";
import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

import { useProjectDialogs } from "@/hooks/use-project-dialogs";
import { CreateProjectDialog } from "@/components/editor/dialogs/create-project-dialog";
import { RenameProjectDialog } from "@/components/editor/dialogs/rename-project-dialog";
import { DeleteProjectDialog } from "@/components/editor/dialogs/delete-project-dialog";

export default function EditorPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  const dialogs = useProjectDialogs();

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dialogs.setIsSubmitting(true);
    // Mock submit
    setTimeout(() => {
      dialogs.closeAll();
    }, 500);
  };

  const handleRenameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dialogs.setIsSubmitting(true);
    // Mock submit
    setTimeout(() => {
      dialogs.closeAll();
    }, 500);
  };

  const handleDeleteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dialogs.setIsSubmitting(true);
    // Mock submit
    setTimeout(() => {
      dialogs.closeAll();
    }, 500);
  };

  return (
    <div className="flex h-screen flex-col bg-background text-foreground overflow-hidden">
      <EditorNavbar
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      <div className="relative flex flex-1 overflow-hidden">
        <ProjectSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          onOpenCreate={dialogs.openCreateDialog}
          onOpenRename={dialogs.openRenameDialog}
          onOpenDelete={dialogs.openDeleteDialog}
        />

        <main className="flex flex-1 items-center justify-center p-6">
          <div className="flex flex-col items-center text-center space-y-6 max-w-md">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold tracking-tight">
                Create a project or open an existing one
              </h2>
              <p className="text-muted-foreground">
                Start a new architecture workspace, or choose a project from the sidebar.
              </p>
            </div>
            
            <Button onClick={dialogs.openCreateDialog} className="gap-2">
              <Plus className="h-4 w-4" />
              New Project
            </Button>
          </div>
        </main>
      </div>

      {/* Dialogs */}
      <CreateProjectDialog
        open={dialogs.createOpen}
        onOpenChange={dialogs.setCreateOpen}
        projectName={dialogs.projectName}
        setProjectName={dialogs.setProjectName}
        projectSlug={dialogs.projectSlug}
        isSubmitting={dialogs.isSubmitting}
        onSubmit={handleCreateSubmit}
      />
      <RenameProjectDialog
        open={dialogs.renameOpen}
        onOpenChange={dialogs.setRenameOpen}
        project={dialogs.selectedProject}
        projectName={dialogs.projectName}
        setProjectName={dialogs.setProjectName}
        isSubmitting={dialogs.isSubmitting}
        onSubmit={handleRenameSubmit}
      />
      <DeleteProjectDialog
        open={dialogs.deleteOpen}
        onOpenChange={dialogs.setDeleteOpen}
        project={dialogs.selectedProject}
        isSubmitting={dialogs.isSubmitting}
        onSubmit={handleDeleteSubmit}
      />
    </div>
  );
}
