"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CONFIRMED_SERVICES } from "@/lib/data/confirmed-services";
import { enquirySchema, type EnquiryInput } from "@/lib/validations/enquiry";

interface QuotationFormProps {
  initialServiceSlug?: string;
}

export function QuotationForm({ initialServiceSlug }: QuotationFormProps) {
  const matchedService = CONFIRMED_SERVICES.find(
    (s) => s.slug === initialServiceSlug,
  );
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [submitState, setSubmitState] = React.useState<"idle" | "submitting" | "success">("idle");

  const form = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      full_name: "",
      email: "",
      phone: "",
      company: "",
      location: "",
      service_interest: matchedService?.title ?? "",
      message: "",
      source_page: "/request-quotation",
      website: "",
    },
  });

  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(values: EnquiryInput) {
    setServerError(null);
    setSubmitState("submitting");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
      };

      if (!response.ok) {
        const message =
          payload.error || "Unable to submit quotation request. Please try again.";
        setServerError(message);
        setSubmitState("idle");
        toast.error(message);
        return;
      }

      setSubmitState("success");
      await new Promise((r) => setTimeout(r, 350));
      toast.success(
        "Quotation request submitted successfully. Our engineering team will contact you.",
      );
      form.reset({
        full_name: "",
        email: "",
        phone: "",
        company: "",
        location: "",
        service_interest: matchedService?.title ?? "",
        message: "",
        source_page: "/request-quotation",
        website: "",
      });
      window.setTimeout(() => setSubmitState("idle"), 1600);
    } catch {
      const message = "Network error while sending request. Please try again.";
      setServerError(message);
      setSubmitState("idle");
      toast.error(message);
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        noValidate
        className="space-y-5"
      >
        {/* CSS-hidden honeypot for basic bot deterrence */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -left-[9999px] top-auto h-px w-px overflow-hidden opacity-0"
        >
          <label htmlFor="hp-website">Website</label>
          <input
            id="hp-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...form.register("website")}
          />
        </div>

        {serverError && (
          <div
            role="alert"
            className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
          >
            {serverError}
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="full_name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name *</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Your full name"
                    autoComplete="name"
                    required
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email Address *</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone / WhatsApp *</FormLabel>
                <FormControl>
                  <Input
                    type="tel"
                    placeholder="+977 98XXXXXXXX"
                    autoComplete="tel"
                    required
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="company"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Company / Organization (Optional)</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Company or farm name"
                    autoComplete="organization"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="location"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Site Location (Optional)</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Municipality / District (e.g., Lalbandi, Sarlahi)"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="service_interest"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Service Required</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  value={field.value || undefined}
                >
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {CONFIRMED_SERVICES.map((service) => (
                      <SelectItem key={service.slug} value={service.title}>
                        {service.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Project / Requirement Details *</FormLabel>
              <FormControl>
                <Textarea
                  rows={5}
                  placeholder="Describe your site requirement, estimated load or pump need, and preferred timeline."
                  required
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting || submitState === "submitting"}
          data-submit-state={submitState}
        >
          {submitState === "submitting" || isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              <span>Submitting Request...</span>
            </>
          ) : submitState === "success" ? (
            <>
              <Check className="size-4" aria-hidden="true" />
              <span>Request Sent</span>
            </>
          ) : (
            <span>Submit Quotation Request</span>
          )}
        </Button>
      </form>
    </Form>
  );
}
