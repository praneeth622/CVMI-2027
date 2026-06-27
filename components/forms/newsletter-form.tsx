"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { newsletterSchema, type NewsletterValues } from "@/lib/validators";

export function NewsletterForm() {
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsletterValues>({ resolver: zodResolver(newsletterSchema) });

  async function onSubmit(values: NewsletterValues) {
    setSubmitting(true);
    // Mock submission — no backend. Simulate latency.
    await new Promise((r) => setTimeout(r, 600));
    setSubmitting(false);
    toast.success("Subscribed!", {
      description: `We'll keep ${values.email} posted on CVMI 2027.`,
    });
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-2" noValidate>
      <div className="flex gap-2">
        <Input
          type="email"
          placeholder="you@university.edu"
          aria-label="Email address"
          aria-invalid={!!errors.email}
          className="h-10 border-white/20 bg-white/10 text-white placeholder:text-white/50 focus-visible:border-white"
          {...register("email")}
        />
        <Button
          type="submit"
          disabled={submitting}
          className="h-10 shrink-0 bg-gold px-4 text-white hover:bg-gold-dark"
          aria-label="Subscribe"
        >
          <Send className="size-4" />
        </Button>
      </div>
      {errors.email && (
        <p className="text-xs text-gold-soft">{errors.email.message}</p>
      )}
    </form>
  );
}
