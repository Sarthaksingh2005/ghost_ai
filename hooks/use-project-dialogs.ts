import { useState, useCallback } from 'react';
import { Project } from '@/lib/mock-data';

export function useProjectDialogs() {
  const [createOpen, setCreateOpen] = useState(false);
  const [renameOpen, setRenameOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  const [projectName, setProjectName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Generate a live slug from the name
  const projectSlug = projectName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');

  const openCreateDialog = useCallback(() => {
    setProjectName('');
    setCreateOpen(true);
  }, []);

  const openRenameDialog = useCallback((project: Project) => {
    setSelectedProject(project);
    setProjectName(project.name);
    setRenameOpen(true);
  }, []);

  const openDeleteDialog = useCallback((project: Project) => {
    setSelectedProject(project);
    setDeleteOpen(true);
  }, []);

  const closeAll = useCallback(() => {
    setCreateOpen(false);
    setRenameOpen(false);
    setDeleteOpen(false);
    setTimeout(() => {
      setSelectedProject(null);
      setProjectName('');
      setIsSubmitting(false);
    }, 200); // Wait for dialog animation
  }, []);

  return {
    createOpen,
    setCreateOpen,
    renameOpen,
    setRenameOpen,
    deleteOpen,
    setDeleteOpen,
    selectedProject,
    projectName,
    setProjectName,
    projectSlug,
    isSubmitting,
    setIsSubmitting,
    openCreateDialog,
    openRenameDialog,
    openDeleteDialog,
    closeAll
  };
}
