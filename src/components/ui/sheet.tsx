"use client";

import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  side?: "left" | "right";
  header?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export function Sheet({
  open,
  onOpenChange,
  side = "right",
  header,
  children,
  className,
}: SheetProps) {
  return (
    <div className="fixed inset-0 z-40 pointer-events-none">
      {open && (
        <>
          <SheetOverlay onClick={() => onOpenChange(false)} />
          <SheetPanel
            side={side}
            className={cn(
              side === "left" ? "translate-x-0" : "-translate-x-full",
              className
            )}
          >
            {header && (
              <div className="flex items-center justify-between p-4 border-b border-border-soft">
                {header}
                <SheetClose onClick={() => onOpenChange(false)} />
              </div>
            )}
            <div className="flex-1 min-h-0 overflow-y-auto p-4">{children}</div>
          </SheetPanel>
        </>
      )}
    </div>
  );
}

function SheetOverlay({ onClick }: { onClick: () => void }) {
  return (
    <div
      className="fixed inset-0 z-39 bg-black/35 backdrop-blur-sm"
      onClick={onClick}
    />
  );
}

function SheetPanel({
  side,
  children,
  className,
}: {
  side: SheetProps["side"];
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <aside
      className={cn(
        "fixed inset-y-0 z-50 flex flex-col max-h-full w-full max-w-[80vw] border-l border-border bg-surface shadow-lg animate-in slide-in-from-right-2 sm:slide-in-from-right-2",
        side === "left" ? "left-0" : "right-0",
        className
      )}
    >
      {children}
    </aside>
  );
}

function SheetClose({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="rounded-sm p-1.5 text-text-muted opacity-70 transition-opacity hover:opacity-100 hover:bg-surface-muted"
      aria-label="Close"
    >
      <X className="h-4 w-4" />
    </button>
  );
}
