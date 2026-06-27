import { z } from "zod";

export const registrationSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email address."),
  affiliation: z.string().min(2, "Please enter your affiliation."),
  country: z.string().min(2, "Please enter your country."),
  category: z.string().min(1, "Please select a registration category."),
  paperId: z.string().optional(),
  ieeeMember: z.boolean().optional(),
});

export type RegistrationValues = z.infer<typeof registrationSchema>;

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email address."),
  subject: z.string().min(2, "Please enter a subject."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export type ContactValues = z.infer<typeof contactSchema>;

export const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
});

export type NewsletterValues = z.infer<typeof newsletterSchema>;
