"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Field, Input } from "@/components/ui/Input";

export function AddCategoryButton() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: String(form.get("name")),
        usefulLifeYears: Number(form.get("usefulLifeYears")),
        depreciationRate: Number(form.get("depreciationRate")),
      }),
    });

    setLoading(false);
    if (!res.ok) {
      setError("Could not create this category.");
      return;
    }
    setOpen(false);
    router.refresh();
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>Add category</Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Add asset category">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Field label="Category name" htmlFor="name">
            <Input id="name" name="name" required placeholder="e.g. ICT Equipment" />
          </Field>
          <Field label="Useful life (years)" htmlFor="usefulLifeYears">
            <Input id="usefulLifeYears" name="usefulLifeYears" type="number" min="1" required defaultValue={5} />
          </Field>
          <Field
            label="Depreciation rate (% / year)"
            htmlFor="depreciationRate"
            hint="Used to estimate current book value"
          >
            <Input
              id="depreciationRate"
              name="depreciationRate"
              type="number"
              min="1"
              max="100"
              step="0.1"
              required
              defaultValue={20}
            />
          </Field>
          {error && <p className="text-sm text-brick-500">{error}</p>}
          <div className="flex justify-end gap-3">
            <Button type="button" variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Saving…" : "Add category"}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
