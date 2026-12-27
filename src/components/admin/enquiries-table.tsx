"use client";

import * as React from "react";
import { toast } from "sonner";
import { updateEnquiryStatusAction } from "@/app/(admin)/admin/actions";
import { EnquiryStatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { AdminEnquiryRow } from "@/lib/supabase/admin-queries";
import { ENQUIRY_STATUSES, type EnquiryStatus } from "@/lib/validations/admin";

interface EnquiriesTableProps {
  initialRows: AdminEnquiryRow[];
}

export function EnquiriesTable({ initialRows }: EnquiriesTableProps) {
  const [rows, setRows] = React.useState(initialRows);
  const [selected, setSelected] = React.useState<AdminEnquiryRow | null>(null);
  const [nextStatus, setNextStatus] = React.useState<EnquiryStatus>("new");
  const [saving, setSaving] = React.useState(false);

  function openStatusDialog(row: AdminEnquiryRow) {
    setSelected(row);
    const normalized = row.status.toLowerCase();
    setNextStatus(
      (ENQUIRY_STATUSES as readonly string[]).includes(normalized)
        ? (normalized as EnquiryStatus)
        : "new",
    );
  }

  async function handleSaveStatus() {
    if (!selected) return;
    setSaving(true);
    const res = await updateEnquiryStatusAction(selected.id, nextStatus);
    setSaving(false);

    if (res.error) {
      toast.error(res.error);
      return;
    }

    setRows((prev) =>
      prev.map((item) =>
        item.id === selected.id ? { ...item, status: nextStatus } : item,
      ),
    );
    toast.success("Enquiry status updated.");
    setSelected(null);
  }

  if (rows.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-border bg-card p-8 text-center text-sm text-muted-foreground">
        No enquiries have been received yet.
      </div>
    );
  }

  return (
    <>
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <Table>
          <TableHeader className="bg-muted">
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Service Interest</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="text-muted-foreground">
                  {new Date(row.created_at).toLocaleDateString()}
                </TableCell>
                <TableCell className="font-medium">{row.full_name}</TableCell>
                <TableCell>{row.email}</TableCell>
                <TableCell>{row.phone}</TableCell>
                <TableCell className="text-muted-foreground">
                  {row.service_interest || "General"}
                </TableCell>
                <TableCell>
                  <button
                    type="button"
                    onClick={() => openStatusDialog(row)}
                    className="cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    aria-label={`Update status for ${row.full_name}`}
                  >
                    <EnquiryStatusBadge status={row.status} />
                  </button>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => openStatusDialog(row)}
                  >
                    Manage
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Manage Enquiry</DialogTitle>
            <DialogDescription>
              {selected?.full_name} ({selected?.email})
            </DialogDescription>
          </DialogHeader>

          {selected && (
            <div className="space-y-4 text-sm">
              <div className="rounded-lg border border-border bg-muted p-3">
                <p className="font-medium text-foreground">Message</p>
                <p className="mt-1 whitespace-pre-wrap text-muted-foreground">
                  {selected.message}
                </p>
              </div>

              <div className="space-y-2">
                <label htmlFor="enquiry-status-select" className="text-sm font-medium">
                  Status
                </label>
                <Select
                  value={nextStatus}
                  onValueChange={(v) => setNextStatus(v as EnquiryStatus)}
                >
                  <SelectTrigger id="enquiry-status-select" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">New</SelectItem>
                    <SelectItem value="contacted">Contacted</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                    <SelectItem value="spam">Spam</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setSelected(null)}
            >
              Cancel
            </Button>
            <Button type="button" onClick={handleSaveStatus} disabled={saving}>
              {saving ? "Saving..." : "Save Status"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
