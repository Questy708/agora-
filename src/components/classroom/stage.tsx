"use client";

import { cn } from "@/lib/utils";
import type { Participant } from "@/types";
import { Mic, FileText, Presentation } from "lucide-react";

interface StageProps {
  featuredParticipant: Participant | null;
  panes: number;
}

export default function Stage({ featuredParticipant, panes }: StageProps) {
  const paneCount = Math.min(panes, 8);

  return (
    <div className="flex-1 bg-gray-900 p-3">
      <div
        className={cn(
          "grid h-full gap-2",
          paneCount <= 1 && "grid-cols-1",
          paneCount === 2 && "grid-cols-2",
          paneCount === 3 && "grid-cols-3",
          paneCount === 4 && "grid-cols-2 grid-rows-2",
          paneCount >= 5 && paneCount <= 6 && "grid-cols-3 grid-rows-2",
          paneCount >= 7 && "grid-cols-4 grid-rows-2"
        )}
      >
        {/* Main pane - featured speaker or content */}
        <div
          className={cn(
            "rounded-xl overflow-hidden relative",
            paneCount <= 2 ? "col-span-1" : "col-span-2 row-span-2"
          )}
        >
          {featuredParticipant ? (
            <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-800 flex flex-col items-center justify-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white text-3xl font-semibold mb-4">
                {featuredParticipant.initials}
              </div>
              <p className="text-white font-medium text-lg">
                {featuredParticipant.name}
              </p>
              <div className="flex items-center gap-2 mt-2 text-white/60 text-sm">
                <Mic className="h-4 w-4 text-success" />
                Speaking
              </div>
            </div>
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex flex-col items-center justify-center text-white/40">
              <Presentation className="h-16 w-16 mb-4" />
              <p className="text-lg font-medium">Stage</p>
              <p className="text-sm mt-1">
                Content and featured speakers appear here
              </p>
            </div>
          )}
        </div>

        {/* Side panes */}
        {paneCount >= 2 && (
          <div className="rounded-xl overflow-hidden bg-gray-800 flex flex-col items-center justify-center text-white/40 p-4">
            <FileText className="h-10 w-10 mb-3" />
            <p className="text-sm font-medium text-center">
              Shared Document
            </p>
            <p className="text-xs text-center mt-1">
              Google Docs / Workbook
            </p>
          </div>
        )}

        {paneCount >= 3 && (
          <div className="rounded-xl overflow-hidden bg-gray-800 flex flex-col items-center justify-center text-white/40 p-4">
            <Presentation className="h-10 w-10 mb-3" />
            <p className="text-sm font-medium text-center">Whiteboard</p>
            <p className="text-xs text-center mt-1">
              Collaborative drawing
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
