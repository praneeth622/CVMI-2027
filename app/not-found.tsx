import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center bg-surface py-section">
      <div className="container-page text-center">
        <p className="text-7xl font-bold tracking-tight text-maroon sm:text-8xl">404</p>
        <h1 className="mt-4 text-2xl font-bold text-foreground sm:text-3xl">
          Page not found
        </h1>
        <p className="mx-auto mt-3 max-w-md text-on-surface-variant">
          The page you’re looking for doesn’t exist or may have moved. Let’s get you back on
          track.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button
            asChild
            className="h-11 bg-maroon px-6 font-semibold text-white hover:bg-maroon-dark"
          >
            <Link href="/">
              <Home className="size-4" /> Back to Home
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-11 border-maroon px-6 font-semibold text-maroon hover:bg-maroon hover:text-white"
          >
            <Link href="/cfp">
              <ArrowLeft className="size-4" /> Call for Papers
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
