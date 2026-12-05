import Image from "next/image";

import type { AiTool } from "@/lib/ai-tools";
import { cn } from "@/lib/utils";

const SIZES = {
  sm: { tile: "size-10 rounded-lg p-1.5", px: 40 },
  md: { tile: "size-12 rounded-xl p-2", px: 48 },
  lg: { tile: "size-20 rounded-2xl p-3", px: 80 },
} as const;

interface AiToolLogoProps {
  tool: Pick<AiTool, "name" | "logo">;
  size?: keyof typeof SIZES;
  className?: string;
}

/** The tool's official logo on a white tile, so it reads well in light and dark mode. */
export function AiToolLogo({ tool, size = "md", className }: AiToolLogoProps) {
  const { tile, px } = SIZES[size];
  return (
    <span
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden border border-black/5 bg-white shadow-sm",
        tile,
        className,
      )}
    >
      <Image
        src={tool.logo}
        alt={`${tool.name} logo`}
        width={px}
        height={px}
        unoptimized={tool.logo.endsWith(".svg")}
        className="size-full object-contain"
      />
    </span>
  );
}
