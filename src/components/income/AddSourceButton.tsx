"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Field, Input, TextArea } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { INCOME_CATEGORY_LABELS } from "@/components/income/IncomeCategoryBadge";

export function AddSourceButton() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/income-sources", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: String(form.get("name")),
        category: String(form.get("category")),
        description: String(form.get("description") || ""),
      }),
    });

    setLoading(false);
    if (!res.ok) {
      setError("Could not create this income source.");
      return;
    }
    setOpen(false);
    router.refresh();
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>Add source</Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Add income source">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Field label="Source name" htmlFor="name">
            <Input id="name" name="name" required placeholder="e.g. Guest House Rental" />
          </Field>
          <Field label="Category" htmlFor="category">
            <Select id="category" name="category" required defaultValue="OTHER">
              {Object.entries(INCOME_CATEGORY_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Description" htmlFor="description" hint="Optional">
            <TextArea id="description" name="description" rows={2} />
          </Field>
          {error && <p className="text-sm text-brick-500">{error}</p>}
          <div className="flex justify-end gap-3">
            <Button type="button" variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Saving…" : "Add source"}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
