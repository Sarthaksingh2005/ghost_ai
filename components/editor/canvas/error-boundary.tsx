"use client";

import React from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Canvas Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center h-full w-full bg-[#080809] text-white space-y-4">
          <div className="p-4 bg-red-500/10 rounded-full text-red-500">
            <AlertTriangle className="h-8 w-8" />
          </div>
          <h2 className="text-xl font-semibold">Connection Error</h2>
          <p className="text-sm text-white/50 max-w-sm text-center">
            {this.state.error?.message || "Failed to connect to the Liveblocks room."}
          </p>
          <Button 
            onClick={() => window.location.reload()}
            className="bg-cyan-600 hover:bg-cyan-500 text-white"
          >
            Try Again
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}
