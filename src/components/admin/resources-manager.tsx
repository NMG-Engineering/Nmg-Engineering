"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { FileDown, FileText, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import {
  deleteResourceAction,
  upsertResourceAction,
} from "@/app/(admin)/admin/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { AdminResourceRow } from "@/lib/supabase/admin-queries";

const MAX_PDF_BYTES = 10 * 1024 * 1024;

interface ResourcesManagerProps {
  initialResources: AdminResourceRow[];
}

export function ResourcesManager({ initialResources }: ResourcesManagerProps) {
  const router = useRouter();
  const [title, setTitle] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [fileUrl, setFileUrl] = React.useState("");
  const [fileSize, setFileSize] = React.useState<number | undefined>(undefined);
  const [isActive, setIsActive] = React.useState(true);
  const [uploading, setUploading] = React.useState(false);
  const [saving, setSaving] = React.useState(false);

  async function handlePdfUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (file.type !== "application/pdf") {
      toast.error("Only PDF files (.pdf) are allowed.");
      return;
    }

    if (file.size > MAX_PDF_BYTES) {
      toast.error("PDF exceeds the 10 MB maximum upload limit.");
      return;
    }

    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/resources/upload", {
        method: "POST",
        body: fd,
      });
      const json = (await res.json().catch(() => ({}))) as {
        url?: string;
        size?: number;
        error?: string;
      };
      if (!res.ok || !json.url) {
        toast.error(json.error || "PDF upload failed.");
        return;
      }
      setFileUrl(json.url);
      setFileSize(json.size ?? file.size);
      if (!title.trim()) {
        setTitle(file.name.replace(/\.pdf$/i, "").replace(/[-_]+/g, " "));
      }
      toast.success("PDF uploaded to company-resources.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !fileUrl.trim()) {
      toast.error("Provide a title and upload a PDF first.");
      return;
    }

    setSaving(true);
    const res = await upsertResourceAction({
      title: title.trim(),
      description: description.trim(),
      file_url: fileUrl.trim(),
      file_type: "PDF",
      file_size_bytes: fileSize,
      is_active: isActive,
    });
    setSaving(false);

    if (res.error) {
      toast.error(res.error);
      return;
    }

    toast.success("Resource published.");
    setTitle("");
    setDescription("");
    setFileUrl("");
    setFileSize(undefined);
    router.refresh();
  }

  async function handleDelete(item: AdminResourceRow) {
    const res = await deleteResourceAction(item.id);
    if (res.error) {
      toast.error(res.error);
      return;
    }
    await fetch("/api/admin/resources/upload", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: item.file_url }),
    }).catch(() => {});
    toast.success("Resource removed.");
    router.refresh();
  }

  return (
    <div className="space-y-8">
      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="type-h4">Upload Company PDF Resource</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="resource-title">Document Title *</Label>
                <Input
                  id="resource-title"
                  placeholder="e.g., NMG Company Profile / AMC Brochure"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Upload PDF File (max 10 MB) *</Label>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-md border border-border bg-background px-3 py-2 text-sm font-medium hover:bg-muted">
                    <Upload className="size-4" aria-hidden="true" />
                    <span>{uploading ? "Uploading PDF..." : "Choose PDF"}</span>
                    <input
                      type="file"
                      accept=".pdf,application/pdf"
                      onChange={handlePdfUpload}
                      disabled={uploading}
                      className="sr-only"
                    />
                  </label>
                  {fileUrl && (
                    <Badge variant="secondary" className="max-w-xs truncate">
                      Uploaded Ready
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="resource-desc">Summary / Description (Optional)</Label>
              <Textarea
                id="resource-desc"
                rows={2}
                placeholder="Brief summary of brochure specifications, coverage, or certificate."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <label className="flex items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="size-4 accent-primary"
              />
              <span>Active (visible on public /resources downloads page)</span>
            </label>

            <Button type="submit" disabled={saving || uploading || !fileUrl}>
              {saving ? "Publishing..." : "Publish Resource"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-3">
        <h2 className="type-h4 text-foreground">Published Resources</h2>
        {initialResources.length === 0 ? (
          <Card className="border-dashed bg-card">
            <CardContent className="p-6 text-sm text-muted-foreground">
              No PDF resources uploaded yet. Upload your Company Profile, AMC Brochure,
              or Safety Certificates above.
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-3">
            {initialResources.map((item) => (
              <Card key={item.id} className="bg-card">
                <CardContent className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <FileText className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-heading font-semibold text-foreground">
                          {item.title}
                        </p>
                        <Badge variant={item.is_active ? "default" : "outline"}>
                          {item.is_active ? "Active" : "Hidden"}
                        </Badge>
                      </div>
                      {item.description && (
                        <p className="mt-1 text-xs text-muted-foreground">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button asChild variant="outline" size="sm">
                      <a href={item.file_url} target="_blank" rel="noopener noreferrer">
                        <FileDown className="size-4" aria-hidden="true" />
                        <span>View PDF</span>
                      </a>
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(item)}
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                      <span>Delete</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
