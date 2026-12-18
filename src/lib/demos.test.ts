import assert from "node:assert/strict";
import { test } from "node:test";
import { formExamples } from "./form-examples.ts";
import { missingFields, parseSchema, visibleFields, type FormSchema } from "./form-schema.ts";
import { matchesWildcard } from "./wildcard.ts";

const schema: FormSchema = {
  title: "Trip",
  fields: [
    { name: "mode", label: "Mode", type: "select", options: ["Train", "Flight"], required: true },
    { name: "airport", label: "Airport", type: "text", required: true, showIf: { mode: "Flight" } },
  ],
};

function errorFor(value: unknown): string {
  const result = parseSchema(typeof value === "string" ? value : JSON.stringify(value));
  return result.ok ? "" : result.error;
}

test("every example on the site is a valid schema", () => {
  for (const { schema: example } of formExamples)
    assert.equal(errorFor(example), "", example.title);
});

test("broken schemas explain what is wrong", () => {
  const withField = (field: unknown) => ({ title: "A", fields: [field] });
  assert.match(errorFor("{"), /valid JSON/);
  assert.match(errorFor("null"), /title/);
  assert.match(errorFor({ title: "A", fields: [] }), /fields/);
  assert.match(errorFor(withField(null)), /Field 1/);
  assert.match(errorFor(withField({ name: "a", label: "A", type: "date" })), /type/);
  assert.match(errorFor(withField({ name: "a", label: "A", type: "select" })), /options/);
  assert.match(errorFor({ title: "A", fields: [schema.fields[0], schema.fields[0]] }), /Two fields/);
});

test("conditional fields appear only when their condition holds", () => {
  const names = (values: Record<string, string>) => visibleFields(schema, values).map((f) => f.name);
  assert.deepEqual(names({}), ["mode"]);
  assert.deepEqual(names({ mode: "Flight" }), ["mode", "airport"]);
});

test("a condition on false matches an untouched checkbox", () => {
  const form: FormSchema = {
    title: "A",
    fields: [{ name: "why", label: "Why", type: "text", showIf: { going: false } }],
  };
  assert.equal(visibleFields(form, {}).length, 1);
  assert.equal(visibleFields(form, { going: true }).length, 0);
});

test("only visible required fields block a submit, and blanks don't count", () => {
  assert.deepEqual(missingFields(schema, { mode: "Train" }), []);
  assert.deepEqual(missingFields(schema, { mode: "Flight", airport: "  " }), ["airport"]);
});

test("a field named after an Object method starts empty", () => {
  const form: FormSchema = {
    title: "A",
    fields: [{ name: "constructor", label: "C", type: "text", required: true }],
  };
  assert.deepEqual(missingFields(form, {}), ["constructor"]);
});

test("wildcards match whole values", () => {
  for (const pattern of ["48120", "48*", "4*1*0", "*"])
    assert.ok(matchesWildcard("48120", pattern), pattern);
  for (const pattern of ["481", "4.*0", "4*9*0"])
    assert.ok(!matchesWildcard("48120", pattern), pattern);
  assert.ok(!matchesWildcard("481", "481*1"));
});
