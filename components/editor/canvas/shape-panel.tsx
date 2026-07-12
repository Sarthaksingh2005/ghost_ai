"use client";

import { Square, Diamond, Circle, Hexagon, Database, RectangleHorizontal } from "lucide-react";

interface ShapeConfig {
  icon: React.ReactNode;
  title: string;
  shape: string;
  width: number;
  height: number;
}

const SHAPES: ShapeConfig[] = [
  { icon: <Square className="w-5 h-5" />, title: "Rectangle", shape: "rectangle", width: 160, height: 80 },
  { icon: <Diamond className="w-5 h-5" />, title: "Diamond", shape: "diamond", width: 120, height: 120 },
  { icon: <Circle className="w-5 h-5" />, title: "Circle", shape: "circle", width: 100, height: 100 },
  { icon: <RectangleHorizontal className="w-5 h-5" />, title: "Pill", shape: "pill", width: 160, height: 80 },
  { icon: <Database className="w-5 h-5" />, title: "Cylinder", shape: "cylinder", width: 120, height: 160 },
  { icon: <Hexagon className="w-5 h-5" />, title: "Hexagon", shape: "hexagon", width: 120, height: 120 },
];

export function ShapePanel() {
  const onDragStart = (event: React.DragEvent<HTMLDivElement>, config: ShapeConfig) => {
    const payload = JSON.stringify({ shape: config.shape, width: config.width, height: config.height });
    event.dataTransfer.setData("application/reactflow", payload);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[50] bg-[#111114]/90 backdrop-blur-xl border border-white/10 rounded-full px-3 py-2 flex gap-1 shadow-2xl"
      // Prevent the panel itself from capturing drop events
      onDragOver={(e) => e.stopPropagation()}
    >
      {SHAPES.map((config) => (
        <div
          key={config.shape}
          className="flex items-center justify-center h-10 w-10 rounded-full text-white/70 hover:text-cyan-400 hover:bg-cyan-500/10 cursor-grab active:cursor-grabbing transition-colors select-none"
          title={config.title}
          draggable={true}
          onDragStart={(e) => onDragStart(e, config)}
        >
          {config.icon}
        </div>
      ))}
    </div>
  );
}
