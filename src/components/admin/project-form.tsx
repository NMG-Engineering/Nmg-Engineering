"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Trash2, Upload } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { upsertProjectAction } from "@/app/(admin)/admin/actions";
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
import { Textarea } from "@/components/ui/textarea";
import type { AdminProjectRow } from "@/lib/supabase/admin-queries";
import { projectSchema, type ProjectInput } from "@/lib/validations/admin";

const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

interface ProjectFormProps {
  initialData?: AdminProjectRow | null;
}

export function ProjectForm({ initialData }: ProjectFormProps) {
  const router = useRouter();
  const [uploading, setUploading] = React.useState(false);

  const initialImages = initialData
    ? initialData.images.length > 0
      ? initialData.images.map((i) => i.image_url)
      : initialData.cover_image_url
        ? [initialData.cover_image_url]
        : []
    : [];

  const form = useForm<ProjectInput>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      id: initialData?.id,
      title: initialData?.title ?? "",
      slug: initialData?.slug ?? "",
      location: initialData?.location ?? "",
      completed_at: initialData?.completed_at ?? "",
      category: initialData?.category ?? "",
      system_capacity: initialData?.system_capacity ?? "",
      scope: initialData?.scope ?? "",
      outcome: initialData?.outcome ?? "",
      is_active: initialData?.is_active ?? true,
      is_verified: initialData?.is_verified ?? false,
      image_urls: initialImages,
    },
  });

  const imageUrls = useWatch({ control: form.control, name: "image_urls" }) ?? [];
  const isSubmitting = form.formState.isSubmitting;

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      toast.error("Only JPG, JPEG, PNG, and WEBP images are allowed.");
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      toast.error("File exceeds the 5 MB maximum upload limit.");
      return;
    }

    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const json = (await res.json().catch(() => ({}))) as {
        url?: string;
        error?: string;
      };
      if (!res.ok || !json.url) {
        toast.error(json.error || "Image upload failed.");
        return;
      }
      form.setValue("image_urls", [...imageUrls, json.url], { shouldDirty: true });
      toast.success("Image uploaded to project-images.");
    } finally {
      setUploading(false);
    }
  }

  async function handleRemoveImage(url: string) {
    form.setValue(
      "image_urls",
      imageUrls.filter((item) => item !== url),
      { shouldDirty: true },
    );
    await fetch("/api/admin/upload", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    }).catch(() => {});
  }

  async function onSubmit(values: ProjectInput) {
    const res = await upsertProjectAction(values);
    if (res.error) {
      toast.error(res.error);
      return;
    }
    toast.success(initialData ? "Project updated." : "Project created.");
    router.push("/admin/projects");
    router.refresh();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Project Title *</FormLabel>
                <FormControl>
                  <Input
                    placeholder="e.g., 10 kWp Commercial Rooftop Array"
                    {...field}
                    onChange={(e) => {
                      field.onChange(e);
                      if (!initialData && !form.getFieldState("slug").isDirty) {
                        form.setValue("slug", slugify(e.target.value));
                      }
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="slug"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Slug *</FormLabel>
                <div className="flex gap-2">
                  <FormControl>
                    <Input placeholder="project-slug" {...field} />
                  </FormControl>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() =>
                      form.setValue("slug", slugify(form.getValues("title")), {
                        shouldDirty: true,
                      })
                    }
                  >
                    Generate
                  </Button>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <FormField
            control={form.control}
            name="location"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Location</FormLabel>
                <FormControl>
                  <Input placeholder="Lalbandi, Sarlahi" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="completed_at"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Date</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Type / Category</FormLabel>
                <FormControl>
                  <Input placeholder="Solar Installation" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="system_capacity"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Capacity</FormLabel>
                <FormControl>
                  <Input placeholder="10 kWp" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="scope"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Scope</FormLabel>
              <FormControl>
                <Textarea rows={3} placeholder="Engineering & installation scope..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="outcome"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Outcome</FormLabel>
              <FormControl>
                <Textarea rows={3} placeholder="Verified commissioning outcome..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="space-y-3 rounded-xl border border-border bg-muted/40 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-foreground">Project Images</p>
              <p className="text-xs text-muted-foreground">
                Upload JPG, PNG, or WEBP up to 5 MB to <code className="font-mono">project-images</code>.
                Use descriptive filenames (e.g.{" "}
                <code className="font-mono">solar-panel-installation-lalbandi.jpg</code>{" "}
                rather than <code className="font-mono">IMG_1234.jpg</code>) for image SEO.
              </p>
            </div>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-border bg-background px-3 py-2 text-sm font-medium hover:bg-muted">
              <Upload className="size-4" aria-hidden="true" />
              <span>{uploading ? "Uploading..." : "Upload Image"}</span>
              <input
                type="file"
                accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                disabled={uploading}
                className="sr-only"
              />
            </label>
          </div>

          {imageUrls.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-3">
              {imageUrls.map((url) => (
                <div
                  key={url}
                  className="flex flex-col justify-between gap-2 rounded-lg border border-border bg-card p-2"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={url}
                    alt="Uploaded project asset"
                    className="aspect-[3/2] w-full rounded object-cover"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="xs"
                    onClick={() => handleRemoveImage(url)}
                  >
                    <Trash2 className="size-3.5" aria-hidden="true" />
                    Remove
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>

        <FormField
          control={form.control}
          name="is_active"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center gap-2.5 space-y-0">
              <FormControl>
                <input
                  type="checkbox"
                  checked={field.value}
                  onChange={(e) => field.onChange(e.target.checked)}
                  className="size-4 accent-primary"
                />
              </FormControl>
              <FormLabel className="cursor-pointer">
                Is Active (published on public site)
              </FormLabel>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="is_verified"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center gap-2.5 space-y-0">
              <FormControl>
                <input
                  type="checkbox"
                  checked={field.value}
                  onChange={(e) => field.onChange(e.target.checked)}
                  className="size-4 accent-primary"
                />
              </FormControl>
              <FormLabel className="cursor-pointer">
                Verified real project record (replaces showcase card on homepage)
              </FormLabel>
            </FormItem>
          )}
        />

        <div className="flex gap-3">
          <Button type="submit" disabled={isSubmitting || uploading}>
            {isSubmitting ? "Saving..." : initialData ? "Update Project" : "Create Project"}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/admin/projects")}
          >
            Cancel
          </Button>
        </div>
      </form>
    </Form>
  );
}
