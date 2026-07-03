"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Field, Input, TextArea } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import type { AssetCondition, AssetStatus } from "@/types";

interface AssetFormValues {
  name: string;
  description?: string;
  categoryId: string;
  departmentId: string;
  location: string;
  supplier?: string;
  acquisitionDate: string;
  acquisitionValue: number;
  status: AssetStatus;
  condition: AssetCondition;
  notes?: string;
}

export function AssetForm({
  categories,
  departments,
  initialValues,
  assetId,
}: {
  categories: { id: string; name: string }[];
  departments: { id: string; name: string }[];
  initialValues?: Partial<AssetFormValues>;
  assetId?: string;
}) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get("name")),
      description: String(form.get("description") || ""),
      categoryId: String(form.get("categoryId")),
      departmentId: String(form.get("departmentId")),
      location: String(form.get("location")),
      supplier: String(form.get("supplier") || ""),
      acquisitionDate: String(form.get("acquisitionDate")),
      acquisitionValue: Number(form.get("acquisitionValue")),
      status: String(form.get("status")) as AssetStatus,
      condition: String(form.get("condition")) as AssetCondition,
      notes: String(form.get("notes") || ""),
    };

    const res = await fetch(assetId ? `/api/assets/${assetId}` : "/api/assets", {
      method: assetId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setLoading(false);

    if (!res.ok) {
      setError("Could not save this asset. Please check the fields and try again.");
      return;
    }

    const saved = await res.json();
    router.push(`/assets/${saved.id}`);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Asset name" htmlFor="name">
          <Input id="name" name="name" required defaultValue={initialValues?.name} />
        </Field>
        <Field label="Location" htmlFor="location">
          <Input
            id="location"
            name="location"
            required
            placeholder="e.g. Peda Campus, Block 3, Room 12"
            defaultValue={initialValues?.location}
          />
        </Field>
        <Field label="Category" htmlFor="categoryId">
          <Select id="categoryId" name="categoryId" required defaultValue={initialValues?.categoryId}>
            <option value="">Select category</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Department" htmlFor="departmentId">
          <Select id="departmentId" name="departmentId" required defaultValue={initialValues?.departmentId}>
            <option value="">Select department</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Acquisition date" htmlFor="acquisitionDate">
          <Input
            id="acquisitionDate"
            name="acquisitionDate"
            type="date"
            required
            defaultValue={initialValues?.acquisitionDate}
          />
        </Field>
        <Field label="Acquisition value (ETB)" htmlFor="acquisitionValue">
          <Input
            id="acquisitionValue"
            name="acquisitionValue"
            type="number"
            min="0"
            step="0.01"
            required
            defaultValue={initialValues?.acquisitionValue}
          />
        </Field>
        <Field label="Status" htmlFor="status">
          <Select id="status" name="status" defaultValue={initialValues?.status ?? "IN_STORE"}>
            <option value="IN_USE">In use</option>
            <option value="IN_STORE">In store</option>
            <option value="UNDER_MAINTENANCE">Under maintenance</option>
            <option value="DISPOSED">Disposed</option>
          </Select>
        </Field>
        <Field label="Condition" htmlFor="condition">
          <Select id="condition" name="condition" defaultValue={initialValues?.condition ?? "NEW"}>
            <option value="NEW">New</option>
            <option value="GOOD">Good</option>
            <option value="FAIR">Fair</option>
            <option value="POOR">Poor</option>
          </Select>
        </Field>
        <Field label="Supplier" htmlFor="supplier" hint="Optional">
          <Input id="supplier" name="supplier" defaultValue={initialValues?.supplier} />
        </Field>
      </div>

      <Field label="Description" htmlFor="description" hint="Optional">
        <TextArea id="description" name="description" rows={2} defaultValue={initialValues?.description} />
      </Field>
      <Field label="Notes" htmlFor="notes" hint="Optional — condition remarks, custody history, etc.">
        <TextArea id="notes" name="notes" rows={2} defaultValue={initialValues?.notes} />
      </Field>

      {error && <p className="text-sm text-brick-500">{error}</p>}

      <div className="flex justify-end gap-3">
        <Button type="button" variant="secondary" onClick={() => router.back()}>
          Cancel
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? "Saving…" : assetId ? "Save changes" : "Register asset"}
        </Button>
      </div>
    </form>
  );
}
