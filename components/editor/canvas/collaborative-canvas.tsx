"use client";

import { useCallback, useRef } from "react";
import {
  ReactFlow,
  Background,
  MiniMap,
  BackgroundVariant,
  ConnectionMode,
  useReactFlow,
} from "@xyflow/react";
import { useLiveblocksFlow, Cursors } from "@liveblocks/react-flow";
import { CanvasNode, CanvasEdge } from "@/types/canvas";
import { ShapePanel } from "./shape-panel";
import { CanvasNodeComponent } from "./canvas-node";
import { useMutation } from "@liveblocks/react";
import { LiveObject } from "@liveblocks/client";

import "@xyflow/react/dist/style.css";
import "@liveblocks/react-ui/styles.css";
import "@liveblocks/react-flow/styles.css";

const nodeTypes = {
  canvasNode: CanvasNodeComponent,
};

let idCounter = 0;

export function CollaborativeCanvas() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const { screenToFlowPosition } = useReactFlow();

  const { nodes, edges, onNodesChange, onEdgesChange, onConnect, onDelete } =
    useLiveblocksFlow<CanvasNode, CanvasEdge>({
      suspense: true,
      nodes: { initial: [] },
      edges: { initial: [] },
    });

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useMutation(
    ({ storage }, event: React.DragEvent) => {
      event.preventDefault();
      const dragDataStr = event.dataTransfer.getData("application/reactflow");
      console.log("onDrop fired, dragDataStr:", dragDataStr);
      if (!dragDataStr) return;

      try {
        const { shape, width, height } = JSON.parse(dragDataStr);

        const position = screenToFlowPosition({
          x: event.clientX,
          y: event.clientY,
        });

        // Center the node on the drop point
        position.x -= width / 2;
        position.y -= height / 2;

        const newNode: CanvasNode = {
          id: `${shape}-${Date.now()}-${idCounter++}`,
          type: "canvasNode",
          position,
          data: { label: "", shape, color: "#1a1a1f" },
          style: { width, height },
        };

        console.log("Adding node to storage:", newNode);
        
        // Retrieve the "flow" root object, then the "nodes" LiveMap
        const flow = storage.get("flow");
        if (flow) {
          const nodes = flow.get("nodes");
          if (nodes) {
            // Liveblocks React Flow uses LiveObject for individual nodes
            nodes.set(newNode.id, new LiveObject(newNode));
          }
        }
      } catch (e) {
        console.error("Failed to parse drag payload:", e);
      }
    },
    [screenToFlowPosition]
  );

  return (
    <div 
      className="w-full h-full relative" 
      ref={reactFlowWrapper}
    >
      <ReactFlow
        onDrop={onDrop}
        onDragOver={onDragOver}
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDelete={onDelete}
        connectionMode={ConnectionMode.Loose}
        fitView
      >
        <Background
          variant={BackgroundVariant.Dots}
          color="rgba(255, 255, 255, 0.1)"
          gap={24}
        />
        <MiniMap
          maskColor="rgba(0,0,0,0.5)"
          className="bg-[#111114] border border-white/10 rounded-lg overflow-hidden"
          nodeColor="rgba(0, 200, 212, 0.5)"
        />
        <Cursors />
      </ReactFlow>
      <ShapePanel />
    </div>
  );
}
