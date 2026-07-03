"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Field, Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { ROLE_LABELS } from "@/lib/roles";

export function AddUserButton() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: String(form.get("fullName")),
        email: String(form.get("email")),
        password: String(form.get("password")),
        role: String(form.get("role")),
        department: String(form.get("department") || ""),
      }),
    });

    setLoading(false);
    if (!res.ok) {
      setError("Could not create this account. Check the email isn't already used.");
      return;
    }
    setOpen(false);
    router.refresh();
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>Add user</Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Add a user account">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Field label="Full name" htmlFor="fullName">
            <Input id="fullName" name="fullName" required />
          </Field>
          <Field label="Email" htmlFor="email">
            <Input id="email" name="email" type="email" required placeholder="name@bdu.edu.et" />
          </Field>
          <Field label="Temporary password" htmlFor="password" hint="At least 8 characters">
            <Input id="password" name="password" type="password" required minLength={8} />
          </Field>
          <Field label="Role" htmlFor="role">
            <Select id="role" name="role" required defaultValue="VIEWER">
              {Object.entries(ROLE_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Department" htmlFor="department" hint="Optional">
            <Input id="department" name="department" />
          </Field>
          {error && <p className="text-sm text-brick-500">{error}</p>}
          <div className="flex justify-end gap-3">
            <Button type="button" variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Creating…" : "Create account"}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
