import { cn } from "@/lib/utils";

function initials(name: string) {
  return name
    .replace(/^(Prof\.|Dr\.|Mr\.|Ms\.|Mrs\.)\s+/i, "")
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

/** Circular avatar with initials fallback (placeholder for real photos). */
export function AvatarCircle({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full bg-gradient-to-br from-maroon to-maroon-dark font-semibold text-white",
        className,
      )}
      aria-hidden
    >
      {initials(name)}
    </div>
  );
}
