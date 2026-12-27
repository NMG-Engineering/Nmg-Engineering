"use client";

import * as React from "react";
import { toast } from "sonner";
import { updateServiceAction } from "@/app/(admin)/admin/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { AdminServiceRow } from "@/lib/supabase/admin-queries";

interface ServicesManagerProps {
  initialServices: AdminServiceRow[];
}

function ServiceEditorCard({ service }: { service: AdminServiceRow }) {
  const [title, setTitle] = React.useState(service.title);
  const [shortDesc, setShortDesc] = React.useState(service.short_description ?? "");
  const [description, setDescription] = React.useState(service.description ?? "");
  const [featuresJson, setFeaturesJson] = React.useState(
    JSON.stringify(service.features ?? {}, null, 2),
  );
  const [isActive, setIsActive] = React.useState(service.is_active);
  const [saving, setSaving] = React.useState(false);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const res = await updateServiceAction({
      id: service.id,
      title,
      short_description: shortDesc,
      description,
      features_json: featuresJson,
      is_active: isActive,
    });
    setSaving(false);

    if (res.error) {
      toast.error(res.error);
      return;
    }

    toast.success(`Saved "${title}".`);
  }

  return (
    <Card className="bg-card">
      <CardHeader className="flex flex-row items-center justify-between gap-2">
        <div className="space-y-1">
          <CardTitle className="type-h4">{service.title}</CardTitle>
          <p className="font-mono text-xs text-muted-foreground">/{service.slug}</p>
        </div>
        <Badge variant={isActive ? "default" : "outline"}>
          {isActive ? "Active" : "Inactive"}
        </Badge>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor={`svc-title-${service.id}`}>Title</Label>
            <Input
              id={`svc-title-${service.id}`}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor={`svc-short-${service.id}`}>Short Description</Label>
            <Textarea
              id={`svc-short-${service.id}`}
              rows={2}
              value={shortDesc}
              onChange={(e) => setShortDesc(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor={`svc-desc-${service.id}`}>Full Description</Label>
            <Textarea
              id={`svc-desc-${service.id}`}
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor={`svc-feat-${service.id}`}>
              Features (Scope &amp; Technical Specs JSON)
            </Label>
            <Textarea
              id={`svc-feat-${service.id}`}
              rows={6}
              className="font-mono text-xs"
              value={featuresJson}
              onChange={(e) => setFeaturesJson(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="size-4 accent-primary"
              />
              <span>Is Active</span>
            </label>

            <Button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save Service"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

export function ServicesManager({ initialServices }: ServicesManagerProps) {
  if (initialServices.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-border bg-card p-8 text-center text-sm text-muted-foreground">
        No services found in Supabase. Run{" "}
        <code className="font-mono">0002_seed_services.sql</code> first.
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      {initialServices.map((service) => (
        <ServiceEditorCard key={service.id} service={service} />
      ))}
    </div>
  );
}
