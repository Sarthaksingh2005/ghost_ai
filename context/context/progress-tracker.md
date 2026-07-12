# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Prisma Data Models & Client Setup

## Current Goal

- Add Project and ProjectCollaborator models, Prisma client singleton, and run first migration (05-prisma.md).

## Completed

- Configure shadcn/ui and add UI primitive components (Button, Card, Dialog, Input, Tabs, Textarea, ScrollArea) matching the dark theme in globals.css.
- Implement the top navbar and floating left sidebar shell (project sidebar) as specified in 02-editor.md.
- Implement Clerk authentication (provider, proxy, sign-in/sign-up pages, redirects, user button) as specified in 03-auth.md.
- Implement Project Dialogs (04-project-dialogs.md): editor home screen, Create/Rename/Delete dialogs, sidebar actions with mock data.
- Setup Prisma data models, client singleton with Accelerate vs adapter-pg branching, and first migration (05-prisma.md).
- Implement backend Project API routes (GET, POST, PATCH, DELETE) with Clerk authentication, default naming, and ownership protection (06-project-apis.md).
- Wire editor home sidebar, dynamic workspace page routing, and useProjectActions hooks to real database endpoints (07-wire-editor-home.md).
- Build the `/editor/[projectId]` workspace shell layout, dynamic components, and server-side authentication access helpers (08-editor-workspace-shell.md).
- Implement the share dialog, collaborator list, invitation management, and Clerk Backend API integration (09-share-dialog.md).
- Configure Liveblocks presence, user metadata, cached Node client, and Access Token auth route (10-liveblocks-setup.md).
- Implement the collaborative React Flow canvas with Liveblocks syncing, custom ErrorBoundary, and ClientSideSuspense (11-base-canvas.md).
- Implement the floating shape panel toolbar with HTML5 drag-and-drop to spawn custom canvas nodes (12-shape-panel.md).

## In Progress

- All feature spec steps completed successfully. Ready for next instructions.

## Next Up

- Not started. waiting for next specification.

## Open Questions

- Add unresolved product or implementation questions here.

## Architecture Decisions

- Add decisions that affect the system design or data model.

## Session Notes

- Add context needed to resume work in the next session.
