import { cn } from "@/lib/format";

type Size = "xs" | "sm" | "md" | "lg";

const sizes: Record<Size, string> = {
  xs: "h-6 w-6",
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-16 w-16",
};

export function Avatar({
  src,
  alt,
  size = "md",
  ring = false,
  online = false,
  className,
}: {
  src: string;
  alt: string;
  size?: Size;
  ring?: boolean;
  online?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("relative inline-flex shrink-0", className)}>
      <img
        src={src}
        alt={alt}
        width={64}
        height={64}
        loading="lazy"
        className={cn(
          "rounded-full object-cover bg-surface2",
          sizes[size],
          ring && "ring-2 ring-white/15",
        )}
      />
      {online && (
        <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-black bg-emerald-400" />
      )}
    </span>
  );
}
