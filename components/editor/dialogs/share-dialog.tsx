"use client";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProjectItem } from "@/hooks/use-project-actions";
import { useState, useEffect, useCallback } from "react";
import { User, X, Check, Copy, Loader2, UserPlus } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Collaborator {
  id: string;
  email: string;
  createdAt: string;
  user?: {
    name?: string | null;
    avatarUrl?: string | null;
  } | null;
}

interface ShareDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: ProjectItem | null;
  isOwner: boolean;
}

export function ShareDialog({ open, onOpenChange, project, isOwner }: ShareDialogProps) {
  const [collaborators, setCollaborators] = useState<Collaborator[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [isInviting, setIsInviting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [currentUrl, setCurrentUrl] = useState("");

  const fetchCollaborators = useCallback(async () => {
    if (!project) return;
    setIsLoading(true);
    try {
      const res = await fetch(`/api/projects/${project.id}/collaborators`);
      if (res.ok) {
        const data = await res.json();
        setCollaborators(data);
      } else {
        throw new Error("Failed to load collaborators");
      }
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Network error");
    } finally {
      setIsLoading(false);
    }
  }, [project]);

  useEffect(() => {
    setCurrentUrl(window.location.href);
    if (open) {
      fetchCollaborators();
      setError("");
      setEmailInput("");
    }
  }, [open, fetchCollaborators]);

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!project || !emailInput.trim()) return;

    setIsInviting(true);
    setError("");

    try {
      const res = await fetch(`/api/projects/${project.id}/collaborators`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailInput.trim() }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Failed to invite");
      }

      setEmailInput("");
      await fetchCollaborators();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to invite");
    } finally {
      setIsInviting(false);
    }
  };

  const handleRemove = async (collaboratorId: string) => {
    if (!project) return;
    try {
      const res = await fetch(`/api/projects/${project.id}/collaborators/${collaboratorId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setCollaborators(c => c.filter(x => x.id !== collaboratorId));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!project) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-[#111114]/90 backdrop-blur-xl border-white/10 text-white shadow-2xl rounded-3xl">
        <DialogHeader>
          <DialogTitle className="text-xl">Share &quot;{project.name}&quot;</DialogTitle>
          <DialogDescription className="text-white/50">
            {isOwner ? "Invite others to collaborate on this architecture." : "View who has access to this project."}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-6 py-4">
          {/* Link Copy Section */}
          <div className="flex items-center space-x-2">
            <div className="grid flex-1 gap-2">
              <Input
                readOnly
                value={currentUrl}
                className="bg-black/40 border-white/10 text-white/70 focus-visible:ring-cyan-500/50 h-9"
              />
            </div>
            <Button type="button" size="sm" onClick={copyLink} className="px-3 bg-white/5 hover:bg-white/10 text-white border-0 h-9">
              <span className="sr-only">Copy</span>
              {copied ? <Check className="h-4 w-4 text-cyan-400" /> : <Copy className="h-4 w-4" />}
            </Button>
          </div>

          {/* Invite Section (Owner Only) */}
          {isOwner && (
            <form onSubmit={handleInvite} className="space-y-2">
              <div className="flex items-center space-x-2">
                <Input
                  placeholder="Email address"
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="bg-black/40 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-cyan-500/50 h-9"
                />
                <Button type="submit" disabled={isInviting} className="bg-cyan-600 hover:bg-cyan-500 text-white h-9">
                  {isInviting ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4 mr-2" />}
                  Invite
                </Button>
              </div>
              {error && <p className="text-xs text-red-400">{error}</p>}
            </form>
          )}

          {/* Collaborators List */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold text-white/50 uppercase tracking-wider">Collaborators</h4>

            {isLoading ? (
              <div className="flex justify-center py-4">
                <Loader2 className="h-5 w-5 animate-spin text-white/30" />
              </div>
            ) : collaborators.length === 0 ? (
              <p className="text-sm text-white/40 italic">No collaborators yet.</p>
            ) : (
              <div className="flex flex-col gap-2 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
                {collaborators.map((c) => (
                  <div key={c.id} className="flex items-center justify-between p-2 rounded-xl bg-white/5 border border-white/5">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <Avatar className="h-8 w-8 bg-black/40 border border-white/10">
                        <AvatarImage src={c.user?.avatarUrl || ""} />
                        <AvatarFallback className="bg-transparent text-white/50">
                          <User className="h-4 w-4" />
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col truncate">
                        <span className="text-sm font-medium text-white/90 truncate">
                          {c.user?.name || c.email}
                        </span>
                        {c.user?.name && (
                          <span className="text-xs text-white/40 truncate">{c.email}</span>
                        )}
                      </div>
                    </div>
                    {isOwner && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-white/40 hover:text-red-400 hover:bg-red-400/10 ml-2 flex-shrink-0"
                        onClick={() => handleRemove(c.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
