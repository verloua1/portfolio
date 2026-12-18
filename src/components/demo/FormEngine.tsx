"use client";

import { useState } from "react";
import { formExamples } from "@/lib/form-examples";
import { parseSchema, type Field, type FormSchema } from "@/lib/form-schema";
import RenderedForm from "./RenderedForm";

const LINE_LENGTH = 50;

const formatValue = (value: unknown) =>
  Array.isArray(value) ? `[${value.map((item) => JSON.stringify(item)).join(", ")}]` : JSON.stringify(value);

/** Fills each line with as many of the field's properties as fit. */
function formatField(field: Field): string {
  const lines = [""];
  for (const [key, value] of Object.entries(field)) {
    const property = `"${key}": ${formatValue(value)}`;
    const current = lines[lines.length - 1];
    if (current && current.length + property.length > LINE_LENGTH) lines.push(property);
    else lines[lines.length - 1] = current ? `${current}, ${property}` : property;
  }
  return `    { ${lines.join(",\n      ")} }`;
}

function formatSchema({ title, fields }: FormSchema): string {
  return `{\n  "title": ${JSON.stringify(title)},\n  "fields": [\n${fields.map(formatField).join(",\n")}\n  ]\n}`;
}

export default function FormEngine() {
  const [exampleIndex, setExampleIndex] = useState(0);
  const [source, setSource] = useState(() => formatSchema(formExamples[0].schema));
  const [schema, setSchema] = useState(formExamples[0].schema);
  const [error, setError] = useState<string | null>(null);

  function selectExample(index: number) {
    setExampleIndex(index);
    setSource(formatSchema(formExamples[index].schema));
    setSchema(formExamples[index].schema);
    setError(null);
  }

  function editSource(next: string) {
    setSource(next);
    const result = parseSchema(next);
    if (result.ok) setSchema(result.schema);
    setError(result.ok ? null : result.error);
  }

  return (
    <section
      id="demo"
      aria-labelledby="demo-title"
      className="-mx-3 rounded-3xl bg-stage p-3 sm:mx-0 sm:p-8 lg:p-10"
    >
      <div className="flex flex-col gap-5 px-2 pt-3 pb-5 text-white sm:px-0 sm:pt-0 sm:pb-7 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 id="demo-title" className="text-2xl tracking-tight sm:text-3xl">
            Change the JSON. The form follows.
          </h2>
          <p className="mt-2 max-w-xl">
            A small sample of an idea I shipped at work: 20+ form types from one engine, where a new
            form is configuration, not code.
          </p>
        </div>
        <div role="group" aria-label="Example forms" className="flex flex-none flex-wrap gap-2">
          {formExamples.map((example, index) => (
            <button
              key={example.schema.title}
              type="button"
              aria-pressed={index === exampleIndex}
              onClick={() => selectExample(index)}
              className="min-h-11 rounded-full border border-white px-3.5 text-sm font-medium outline-white aria-pressed:bg-white aria-pressed:text-black"
            >
              {example.schema.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid overflow-hidden rounded-2xl bg-surface lg:grid-cols-[1.15fr_1fr]">
        <div className="order-2 flex flex-col bg-[#131316] p-5 text-[#f3f3f4] sm:p-7 lg:order-1">
          <label htmlFor="schema-source" className="text-sm text-[#b4b5bd]">
            Schema (you can edit this)
          </label>
          <textarea
            id="schema-source"
            value={source}
            onChange={(event) => editSource(event.target.value)}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            aria-describedby="schema-status"
            className="mt-3 min-h-72 w-full flex-1 resize-none whitespace-pre bg-transparent font-mono text-base leading-6 outline-white sm:text-[0.8125rem] lg:min-h-[26rem]"
          />
          <p id="schema-status" role="status" className="mt-3 min-h-6 text-sm text-[#ff9d9d]">
            {error}
          </p>
        </div>
        <div className="order-1 p-5 sm:p-7 lg:order-2">
          <RenderedForm
            key={exampleIndex}
            schema={schema}
            startValues={formExamples[exampleIndex].startValues}
          />
        </div>
      </div>
    </section>
  );
}
