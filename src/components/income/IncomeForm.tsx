"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Field, Input, TextArea } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";

export function IncomeForm({ sources }: { sources: { id: string; name: string }[] }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const payload = {
      sourceId: String(form.get("sourceId")),
      department: String(form.get("department")),
      amount: Number(form.get("amount")),
      receivedDate: String(form.get("receivedDate")),
      referenceNo: String(form.get("referenceNo")),
      notes: String(form.get("notes") || ""),
    };

    const res = await fetch("/api/income", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setLoading(false);

    if (!res.ok) {
      setError("Could not save this income record. Check the reference number is unique.");
      return;
    }

    const saved = await res.json();
    router.push(`/income/${saved.id}`);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Income source" htmlFor="sourceId">
          <Select id="sourceId" name="sourceId" required>
            <option value="">Select source</option>
            {sources.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Department" htmlFor="department">
          <Input id="department" name="department" required placeholder="e.g. Faculty of Business" />
        </Field>
        <Field label="Reference number" htmlFor="referenceNo" hint="Receipt or voucher number">
          <Input id="referenceNo" name="referenceNo" required placeholder="e.g. FIN-2026-00231" />
        </Field>
        <Field label="Amount (ETB)" htmlFor="amount">
          <Input id="amount" name="amount" type="number" min="0" step="0.01" required />
        </Field>
        <Field label="Date received" htmlFor="receivedDate">
          <Input id="receivedDate" name="receivedDate" type="date" required />
        </Field>
      </div>
      <Field label="Notes" htmlFor="notes" hint="Optional">
        <TextArea id="notes" name="notes" rows={2} />
      </Field>

      {error && <p className="text-sm text-brick-500">{error}</p>}

      <div className="flex justify-end gap-3">
        <Button type="button" variant="secondary" onClick={() => router.back()}>
          Cancel
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? "Saving…" : "Record income"}
        </Button>
      </div>
    </form>
  );
}
