import { notFound } from "next/navigation";
import { ProjectForm } from "@/components/admin/project-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildMetadata } from "@/lib/seo/metadata";
import { getAdminProjectById } from "@/lib/supabase/admin-queries";

export const metadata = buildMetadata({
  title: "Edit Project",
  path: "/admin/projects",
  noIndex: true,
});

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await getAdminProjectById(id);

  if (!project) {
    notFound();
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="type-h2 text-foreground">Edit Project</h1>
        <p className="text-sm text-muted-foreground">{project.title}</p>
      </div>

      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="type-h4">Project Details</CardTitle>
        </CardHeader>
        <CardContent>
          <ProjectForm initialData={project} />
        </CardContent>
      </Card>
    </div>
  );
}
