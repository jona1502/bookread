"use client";

import { useFormStatus } from "react-dom";
import { primaryButton } from "./ui";

export function SubmitButton({
  label,
  pendingLabel,
  className = primaryButton,
}: {
  label: string;
  pendingLabel: string;
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={className}>
      {pending ? pendingLabel : label}
    </button>
  );
}
