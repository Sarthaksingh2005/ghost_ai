import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";

export interface ProjectItem {
  id: string;
  name: string;
  description?: string | null;
  status: "DRAFT" | "ARCHIVED";
  canvasJsonPath?: string | null;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
}

export function useProjectActions() {
  const router = useRouter();

  // Create state
  const [createOpen, setCreateOpen] = useState(false);
  const [createName, setCreateName] = useState("");
  const [createSuffix, setCreateSuffix] = useState("");

  // Rename state
  const [renameOpen, setRenameOpen] = useState(false);
  const [renameProject, setRenameProject] = useState<ProjectItem | null>(null);
  const [renameName, setRenameName] = useState("");

  // Delete state
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteProject, setDeleteProject] = useState<ProjectItem | null>(null);

  const [isLoading, setIsLoading] = useState(false);

  // Generate a short 4-character alphanumeric unique suffix
  const generateSuffix = useCallback(() => {
    return Math.random().toString(36).substring(2, 6);
  }, []);

  const openCreateDialog = useCallback(() => {
    setCreateName("");
    setCreateSuffix(generateSuffix());
    setCreateOpen(true);
  }, [generateSuffix]);

  const openRenameDialog = useCallback((project: ProjectItem) => {
    setRenameProject(project);
    setRenameName(project.name);
    setRenameOpen(true);
  }, []);

  const openDeleteDialog = useCallback((project: ProjectItem) => {
    setDeleteProject(project);
    setDeleteOpen(true);
  }, []);

  const closeAll = useCallback(() => {
    setCreateOpen(false);
    setRenameOpen(false);
    setDeleteOpen(false);
    setTimeout(() => {
      setRenameProject(null);
      setRenameName("");
      setDeleteProject(null);
      setCreateName("");
      setCreateSuffix("");
      setIsLoading(false);
    }, 200); // Wait for dialog animations to complete
  }, []);

  // Slugify helper
  const slugify = (name: string, suffix: string) => {
    const base = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
    return `${base || "project"}-${suffix}`;
  };

  const createRoomId = slugify(createName, createSuffix);

  // POST /api/projects
  const createProjectAction = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!createName.trim()) return;

      setIsLoading(true);
      try {
        const response = await fetch("/api/projects", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: createName.trim() }),
        });

        if (!response.ok) throw new Error("Failed to create project");
        const project = await response.json();

        setCreateOpen(false);
        // Navigate to new workspace path: /editor/[projectId]
        router.push(`/editor/${project.id}`);
      } catch (error) {
        console.error("Error creating project:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [createName, router]
  );

  // PATCH /api/projects/[id]
  const renameProjectAction = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!renameProject || !renameName.trim() || renameName.trim() === renameProject.name) return;

      setIsLoading(true);
      try {
        const response = await fetch(`/api/projects/${renameProject.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: renameName.trim() }),
        });

        if (!response.ok) throw new Error("Failed to rename project");

        setRenameOpen(false);
        router.refresh();
      } catch (error) {
        console.error("Error renaming project:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [renameProject, renameName, router]
  );

  // DELETE /api/projects/[id]
  const deleteProjectAction = useCallback(
    async (e: React.FormEvent, activeProjectId?: string) => {
      e.preventDefault();
      if (!deleteProject) return;

      setIsLoading(true);
      try {
        const response = await fetch(`/api/projects/${deleteProject.id}`, {
          method: "DELETE",
        });

        if (!response.ok) throw new Error("Failed to delete project");

        setDeleteOpen(false);
        if (activeProjectId === deleteProject.id) {
          router.push("/editor");
        } else {
          router.refresh();
        }
      } catch (error) {
        console.error("Error deleting project:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [deleteProject, router]
  );

  return {
    createOpen,
    setCreateOpen,
    createName,
    setCreateName,
    createSuffix,
    createRoomId,
    openCreateDialog,

    renameOpen,
    setRenameOpen,
    renameProject,
    renameName,
    setRenameName,
    openRenameDialog,

    deleteOpen,
    setDeleteOpen,
    deleteProject,
    openDeleteDialog,

    isLoading,
    createProjectAction,
    renameProjectAction,
    deleteProjectAction,
    closeAll,
  };
}
