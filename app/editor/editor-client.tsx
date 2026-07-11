"use client";

import { EditorNavbar } from "@/components/editor/editor-navbar";
import { ProjectSidebar } from "@/components/editor/project-sidebar";
import { useState } from "react";
import { Plus, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";

import { useProjectActions, ProjectItem } from "@/hooks/use-project-actions";
import { CreateProjectDialog } from "@/components/editor/dialogs/create-project-dialog";
import { RenameProjectDialog } from "@/components/editor/dialogs/rename-project-dialog";
import { DeleteProjectDialog } from "@/components/editor/dialogs/delete-project-dialog";
import { ShareDialog } from "@/components/editor/dialogs/share-dialog";

interface EditorClientProps {
  myProjects: ProjectItem[];
  sharedProjects: ProjectItem[];
  userId: string;
  activeProject?: ProjectItem;
}

export function EditorClient({ myProjects, sharedProjects, activeProject, userId }: EditorClientProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isRightSidebarOpen, setIsRightSidebarOpen] = useState(true); // Open by default to show the placeholder
  const [shareOpen, setShareOpen] = useState(false);
  
  const actions = useProjectActions();

  return (
    <div className="flex h-screen flex-col bg-[#080809] text-foreground overflow-hidden">
      <div className="relative z-50">
        <EditorNavbar
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          onToggleRightSidebar={() => setIsRightSidebarOpen(!isRightSidebarOpen)}
          onOpenShare={() => setShareOpen(true)}
          activeProjectName={activeProject?.name}
        />
      </div>

      <div className="relative flex flex-1 overflow-hidden">
        {/* Left Sidebar Overlay */}
        <ProjectSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          onOpenCreate={actions.openCreateDialog}
          onOpenRename={actions.openRenameDialog}
          onOpenDelete={actions.openDeleteDialog}
          myProjects={myProjects}
          sharedProjects={sharedProjects}
          activeProjectId={activeProject?.id}
        />

        {/* Main Canvas Area */}
        <main className="flex flex-1 overflow-hidden relative">
          {activeProject ? (
            <div className="flex-1 relative flex flex-col items-center justify-center">
              {/* Premium Canvas Background (Dot Grid + Gradient) */}
              <div className="absolute inset-0 z-0" style={{
                backgroundImage: 'radial-gradient(circle at center, #2a2a30 1px, transparent 1px)',
                backgroundSize: '24px 24px',
                opacity: 0.4
              }} />
              <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent via-[#080809]/50 to-[#080809]" />
              
              <div className="z-10 flex flex-col items-center text-center space-y-4 p-8 rounded-2xl bg-black/40 border border-white/5 backdrop-blur-md shadow-2xl">
                <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-full mb-2 border border-cyan-500/20 shadow-[0_0_15px_rgba(0,200,212,0.15)]">
                  <Bot className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-semibold tracking-tight text-white drop-shadow-sm">
                  {activeProject.name} Workspace
                </h2>
                <p className="text-sm text-cyan-100/50 max-w-sm">
                  Collaborative canvas will be implemented here. Use the AI Assistant panel on the right to start designing.
                </p>
              </div>

              {/* Right Sidebar Overlay (AI Chat) */}
              <aside 
                className={`fixed bottom-0 right-0 top-14 z-40 w-80 border-l border-white/10 bg-[#111114]/80 backdrop-blur-xl transition-transform duration-300 ease-in-out ${isRightSidebarOpen ? "translate-x-0" : "translate-x-full"} flex flex-col`}
              >
                <div className="p-4 border-b border-white/5 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-white/90 flex items-center gap-2">
                    <Bot className="h-4 w-4 text-cyan-400" />
                    AI Assistant
                  </h3>
                </div>
                <div className="flex-1 p-6 flex items-center justify-center">
                  <div className="flex flex-col items-center text-center space-y-3 p-4 border border-dashed border-white/10 rounded-xl bg-white/5">
                    <Bot className="h-8 w-8 text-cyan-400/50" />
                    <p className="text-xs text-white/50">
                      AI Chat will be implemented here.
                    </p>
                  </div>
                </div>
              </aside>
            </div>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center text-center space-y-6 max-w-md mx-auto relative z-10">
              <div className="space-y-2">
                <h2 className="text-2xl font-semibold tracking-tight text-white">
                  Create a project or open an existing one
                </h2>
                <p className="text-muted-foreground">
                  Start a new architecture workspace, or choose a project from the sidebar.
                </p>
              </div>
              
              <Button onClick={actions.openCreateDialog} className="gap-2 bg-cyan-600 hover:bg-cyan-500 text-white border-0">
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
      
      <ShareDialog
        open={shareOpen}
        onOpenChange={setShareOpen}
        project={activeProject || null}
        isOwner={activeProject?.ownerId === userId}
      />
    </div>
  );
}
