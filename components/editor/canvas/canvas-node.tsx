"use client";

import { Handle, Position, NodeProps } from "@xyflow/react";
import { CanvasNode } from "@/types/canvas";

export function CanvasNodeComponent({ data, selected }: NodeProps<CanvasNode>) {
  // For this unit, render every shape as a simple bordered rectangle with the label centered.
  return (
    <div
      className={`
        flex items-center justify-center 
        w-full h-full min-w-[100px] min-h-[50px]
        border-2 rounded-md transition-shadow
        ${selected ? "border-cyan-500 shadow-[0_0_15px_rgba(0,200,212,0.3)]" : "border-white/20"}
      `}
      style={{ backgroundColor: data.color || "#1a1a1f" }}
    >
      <Handle type="target" position={Position.Top} className="w-2 h-2 !bg-cyan-500 border-none" />
      <span className="text-sm font-medium text-white p-2 text-center pointer-events-none break-words">
        {data.label || ""}
      </span>
      <Handle type="source" position={Position.Bottom} className="w-2 h-2 !bg-cyan-500 border-none" />
    </div>
  );
}
