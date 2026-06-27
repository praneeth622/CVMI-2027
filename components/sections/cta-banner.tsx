import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaBanner({
  title = "Be part of CVMI 2027",
  description = "Join the global community advancing computer vision and machine intelligence. Submit your research or register to attend.",
  primary = { label: "Register Now", href: "/registration" },
  secondary = { label: "Submit a Paper", href: "/cfp" },
}: {
  title?: string;
  description?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="bg-emerald py-section text-white">
      <div className="container-page flex flex-col items-center gap-6 text-center">
        <h2 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h2>
        <p className="max-w-2xl text-lg text-white/85">{description}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button
            asChild
            className="h-12 bg-white px-6 text-base font-semibold text-emerald hover:bg-white/90"
          >
            <Link href={primary.href}>
              {primary.label} <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-12 border-white/50 bg-transparent px-6 text-base font-semibold text-white hover:bg-white/10 hover:text-white"
          >
            <Link href={secondary.href}>{secondary.label}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
