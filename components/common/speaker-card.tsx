import { AvatarCircle } from "@/components/common/avatar-circle";
import { Badge } from "@/components/ui/badge";
import type { Speaker } from "@/content/speakers";

export function SpeakerCard({ speaker }: { speaker: Speaker }) {
  return (
    <article className="group flex flex-col rounded-md border border-border bg-card p-6 text-center transition-shadow hover:shadow-[var(--shadow-ambient)]">
      <AvatarCircle
        name={speaker.name}
        className="mx-auto size-24 text-2xl ring-4 ring-maroon/5"
      />
      <Badge
        variant="secondary"
        className="mx-auto mt-4 bg-gold/10 text-gold-dark"
      >
        {speaker.role}
      </Badge>
      <h3 className="mt-3 text-lg font-bold text-foreground">{speaker.name}</h3>
      <p className="text-sm text-on-surface-variant">{speaker.title}</p>
      <p className="text-sm font-medium text-maroon">{speaker.affiliation}</p>
      <p className="mt-4 border-t border-border pt-4 text-sm leading-relaxed text-on-surface-variant">
        <span className="font-medium text-foreground">Talk: </span>
        {speaker.talk}
      </p>
    </article>
  );
}
