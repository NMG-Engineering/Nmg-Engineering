import { ProjectForm } from "@/components/admin/project-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "New Project",
  path: "/admin/projects/new",
  noIndex: true,
});

export default function NewProjectPage() {
  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="type-h2 text-foreground">New Project</h1>
        <p className="text-sm text-muted-foreground">
          Add a verified project case study and upload imagery to{" "}
          <code className="font-mono">project-images</code>.
        </p>
      </div>

      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="type-h4">Project Details</CardTitle>
        </CardHeader>
        <CardContent>
          <ProjectForm />
        </CardContent>
      </Card>
    </div>
  );
}
