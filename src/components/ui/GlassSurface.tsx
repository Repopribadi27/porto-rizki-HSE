import type { ReactNode } from "react";

interface GlassSurfaceProps {
  children: ReactNode;
  className?: string;
  variant?: "outer" | "inner";
  showHandleDots?: boolean;
  statusPill?: string;
  id?: string;
}

/**
 * Shared Liquid Smoked Obsidian Glass container with directional specular rim,
 * subtle three-dot studio handle, and concentric radius nesting.
 */
export function GlassSurface({
  children,
  className = "",
  variant = "outer",
  showHandleDots = false,
  statusPill,
  id,
}: GlassSurfaceProps) {
  if (variant === "inner") {
    return (
      <div
        id={id}
        className={`glass-inner rounded-[20px] p-4 sm:p-5 ${className}`}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      id={id}
      className={`glass-obsidian rounded-[20px] p-3 sm:p-4 ${className}`}
    >
      {(showHandleDots || statusPill) && (
        <div className="mb-2.5 flex flex-col items-center gap-2 pt-0.5 text-center">
          {showHandleDots && (
            <div aria-hidden="true" className="flex items-center gap-1">
              <span className="h-1 w-1 rounded-full bg-[#A8ADB6]/65" />
              <span className="h-1 w-1 rounded-full bg-[#E6E7E9]/85" />
              <span className="h-1 w-1 rounded-full bg-[#A8ADB6]/65" />
            </div>
          )}
          {statusPill && (
            <span className="inline-flex items-center rounded-[20px] border border-[#A8ADB6]/28 bg-[#454B55]/42 px-3 py-0.5 text-[11px] font-medium text-[#E6E7E9] backdrop-blur-md">
              {statusPill}
            </span>
          )}
        </div>
      )}
      {children}
    </div>
  );
}
