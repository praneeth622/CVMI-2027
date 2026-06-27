"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { registrationSchema, type RegistrationValues } from "@/lib/validators";
import { feeRows } from "@/content/fees";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-xs text-destructive">{message}</p>;
}

export function RegistrationForm() {
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<RegistrationValues>({ resolver: zodResolver(registrationSchema) });

  async function onSubmit(values: RegistrationValues) {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    setSubmitting(false);
    toast.success("Registration received!", {
      description: `Thanks ${values.fullName}. This is a demo — a payment link would normally be emailed to ${values.email}.`,
    });
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="fullName">Full Name</Label>
          <Input id="fullName" aria-invalid={!!errors.fullName} {...register("fullName")} />
          <FieldError message={errors.fullName?.message} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="reg-email">Email</Label>
          <Input id="reg-email" type="email" aria-invalid={!!errors.email} {...register("email")} />
          <FieldError message={errors.email?.message} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="affiliation">Affiliation</Label>
          <Input id="affiliation" aria-invalid={!!errors.affiliation} {...register("affiliation")} />
          <FieldError message={errors.affiliation?.message} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="country">Country</Label>
          <Input id="country" aria-invalid={!!errors.country} {...register("country")} />
          <FieldError message={errors.country?.message} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="category">Registration Category</Label>
          <Controller
            control={control}
            name="category"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="category" className="w-full" aria-invalid={!!errors.category}>
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {feeRows.map((row) => (
                    <SelectItem key={row.category} value={row.category}>
                      {row.category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          <FieldError message={errors.category?.message} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="paperId">
            Paper ID <span className="text-muted-foreground">(optional)</span>
          </Label>
          <Input id="paperId" placeholder="e.g. CVMI-1042" {...register("paperId")} />
        </div>
      </div>

      <div className="rounded-md bg-muted px-4 py-3 text-sm text-muted-foreground">
        This is a demonstration form. No payment is processed and no data is stored.
      </div>

      <Button
        type="submit"
        disabled={submitting}
        className="h-11 bg-maroon px-6 font-semibold text-white hover:bg-maroon-dark"
      >
        {submitting ? "Submitting…" : "Submit Registration"}
      </Button>
    </form>
  );
}
