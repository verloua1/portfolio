"use client";

import { useId, useState, type FormEvent } from "react";
import {
  missingFields,
  readValue,
  visibleFields,
  type Field,
  type FormSchema,
  type FormValues,
} from "@/lib/form-schema";

type FieldProps = {
  field: Field;
  value: string | boolean;
  invalid: boolean;
  onChange: (value: string | boolean) => void;
};

function FieldInput({ field, value, invalid, onChange }: FieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const error = invalid && (
    <p id={errorId} className="mt-1 text-sm text-error">
      This one is required.
    </p>
  );
  const aria = { "aria-invalid": invalid, "aria-describedby": invalid ? errorId : undefined };

  if (field.type === "checkbox")
    return (
      <div>
        <label className="flex min-h-11 items-center gap-3">
          <input
            {...aria}
            type="checkbox"
            checked={Boolean(value)}
            onChange={(event) => onChange(event.target.checked)}
            className="size-5 accent-foreground"
          />
          {field.label}
        </label>
        {error}
      </div>
    );

  const shared = { ...aria, id, value: String(value || ""), className: "input mt-1.5" };

  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">
        {field.label}
        {field.required && <span className="font-normal text-muted"> (required)</span>}
      </label>
      {field.type === "select" ? (
        <select {...shared} onChange={(event) => onChange(event.target.value)}>
          <option value="">Choose one</option>
          {[...new Set(field.options)].map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : (
        <input
          {...shared}
          type={field.type}
          autoComplete="off"
          onChange={(event) => onChange(event.target.value)}
        />
      )}
      {error}
    </div>
  );
}

type RenderedFormProps = { schema: FormSchema; startValues: FormValues };

export default function RenderedForm({ schema, startValues }: RenderedFormProps) {
  const [values, setValues] = useState(startValues);
  const [status, setStatus] = useState<"editing" | "invalid" | "valid">("editing");
  const missing = status === "invalid" ? missingFields(schema, values) : [];

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus(missingFields(schema, values).length > 0 ? "invalid" : "valid");
  }

  function updateField(name: string, value: string | boolean) {
    setValues((current) => ({ ...current, [name]: value }));
    if (status === "valid") setStatus("editing");
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex h-full flex-col gap-4">
      <h3 className="text-xl tracking-tight">{schema.title}</h3>
      {visibleFields(schema, values).map((field) => (
        <FieldInput
          key={`${field.name}-${field.type}`}
          field={field}
          value={readValue(values, field.name)}
          invalid={missing.includes(field.name)}
          onChange={(value) => updateField(field.name, value)}
        />
      ))}
      <div className="mt-auto flex flex-wrap items-center gap-4 pt-2">
        <button type="submit" className="button button-solid">
          Check form
        </button>
        <p role="status" className="text-sm text-muted">
          {status === "valid" && "All good. This is a demo, so nothing was sent."}
        </p>
      </div>
    </form>
  );
}
