"use client";

import { LiveblocksProvider, RoomProvider } from "@liveblocks/react";
import { ClientSideSuspense } from "@liveblocks/react";
import { CollaborativeCanvas } from "./collaborative-canvas";
import { Loader2 } from "lucide-react";
import { ErrorBoundary } from "./error-boundary";
import { ReactFlowProvider } from "@xyflow/react";

interface CanvasWrapperProps {
  projectId: string;
}

export function CanvasWrapper({ projectId }: CanvasWrapperProps) {
  return (
    <LiveblocksProvider authEndpoint="/api/liveblocks-auth">
      <ErrorBoundary>
        <RoomProvider 
          id={projectId}
          initialPresence={{ cursor: null, isThinking: false }}
        >
            <ClientSideSuspense 
              fallback={
                <div className="flex w-full h-full items-center justify-center bg-[#080809]">
                  <Loader2 className="h-8 w-8 animate-spin text-cyan-500" />
                </div>
              }
            >
              <ReactFlowProvider>
                <CollaborativeCanvas />
              </ReactFlowProvider>
            </ClientSideSuspense>
        </RoomProvider>
      </ErrorBoundary>
    </LiveblocksProvider>
  );
}
