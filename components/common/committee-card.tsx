import { AvatarCircle } from "@/components/common/avatar-circle";
import type { Member } from "@/content/committee";

export function CommitteeCard({ member }: { member: Member }) {
  return (
    <article className="flex flex-col items-center rounded-md border border-border bg-card p-6 text-center">
      <AvatarCircle name={member.name} className="size-20 text-xl" />
      {member.role && (
        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-gold-dark">
          {member.role}
        </p>
      )}
      <h3 className="mt-1 text-base font-bold text-foreground">{member.name}</h3>
      <p className="mt-1 text-sm text-on-surface-variant">{member.affiliation}</p>
    </article>
  );
}
