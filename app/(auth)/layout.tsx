import { ReactNode } from "react";
import { Network, Share2, FileText } from "lucide-react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#0A0A0A]">
      {/* Left Panel - Hidden on small screens */}
      <div className="hidden lg:flex w-1/2 flex-col justify-center border-r border-border/50 px-16 xl:px-24">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-16">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1ae2d5] font-bold text-black text-sm">
            G
          </div>
          <span className="font-semibold text-white">Ghost AI</span>
        </div>

        {/* Hero Content */}
        <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
          Design systems at the<br />speed of thought.
        </h1>

        <p className="text-[17px] text-muted-foreground mb-16 max-w-md leading-relaxed">
          Describe your architecture in plain English. Ghost AI maps it to a shared canvas your whole team can refine in real time.
        </p>

        {/* Features */}
        <div className="space-y-8">
          <div className="flex gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1ae2d5]/10">
              <Network className="h-5 w-5 text-[#1ae2d5]" />
            </div>
            <div>
              <h3 className="font-semibold text-white text-[15px]">AI Architecture Generation</h3>
              <p className="text-sm text-muted-foreground mt-1 leading-relaxed">Describe your system, AI maps it to nodes and edges on a live canvas.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1ae2d5]/10">
              <Share2 className="h-5 w-5 text-[#1ae2d5]" />
            </div>
            <div>
              <h3 className="font-semibold text-white text-[15px]">Real-time Collaboration</h3>
              <p className="text-sm text-muted-foreground mt-1 leading-relaxed">Live cursors, presence indicators, and shared node editing across your team.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1ae2d5]/10">
              <FileText className="h-5 w-5 text-[#1ae2d5]" />
            </div>
            <div>
              <h3 className="font-semibold text-white text-[15px]">Instant Spec Generation</h3>
              <p className="text-sm text-muted-foreground mt-1 leading-relaxed">Export a complete Markdown technical spec directly from the canvas graph.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Centered Form */}
      <div className="flex flex-1 items-center justify-center p-6 lg:w-1/2 bg-[#0A0A0A]">
        {children}
      </div>
    </div>
  );
}
