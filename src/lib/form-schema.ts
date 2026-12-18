export type FieldType = "text" | "number" | "select" | "checkbox";
export type FormValues = Record<string, string | boolean>;

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: string[];
  showIf?: FormValues;
};

export type FormSchema = { title: string; fields: Field[] };
export type ParseResult = { ok: true; schema: FormSchema } | { ok: false; error: string };

const FIELD_TYPES: FieldType[] = ["text", "number", "select", "checkbox"];
const MAX_FIELDS = 12;

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isTextList = (value: unknown) =>
  Array.isArray(value) && value.length > 0 && value.every((item) => typeof item === "string");

const isCondition = (value: unknown) =>
  isObject(value) &&
  Object.values(value).every((item) => typeof item === "string" || typeof item === "boolean");

function fieldError(field: unknown, position: number): string | null {
  if (!isObject(field)) return `Field ${position} must be an object.`;
  const { name, label, type, required, options, showIf } = field;

  if (typeof name !== "string" || !name) return `Field ${position} needs a "name".`;
  if (typeof label !== "string" || !label) return `"${name}" needs a "label".`;
  if (!FIELD_TYPES.includes(type as FieldType))
    return `"${name}" needs a "type": ${FIELD_TYPES.join(", ")}.`;
  if (required !== undefined && typeof required !== "boolean")
    return `"required" on "${name}" must be true or false.`;
  if (type === "select" && !isTextList(options)) return `"${name}" needs a list of text "options".`;
  if (showIf !== undefined && !isCondition(showIf))
    return `"showIf" on "${name}" must match a field to a value.`;
  return null;
}

export function parseSchema(source: string): ParseResult {
  let data: unknown;
  try {
    data = JSON.parse(source);
  } catch {
    return { ok: false, error: "That isn’t valid JSON yet. Check for a missing comma or quote." };
  }

  if (!isObject(data) || typeof data.title !== "string")
    return { ok: false, error: 'The schema needs a "title".' };
  if (!Array.isArray(data.fields) || data.fields.length === 0)
    return { ok: false, error: 'The schema needs a list of "fields".' };
  if (data.fields.length > MAX_FIELDS)
    return { ok: false, error: `This demo stops at ${MAX_FIELDS} fields.` };

  for (const [index, field] of data.fields.entries()) {
    const error = fieldError(field, index + 1);
    if (error) return { ok: false, error };
  }

  const names = data.fields.map((field) => field.name);
  const repeated = names.find((name, index) => names.indexOf(name) !== index);
  if (repeated) return { ok: false, error: `Two fields are named "${repeated}".` };

  return { ok: true, schema: data as FormSchema };
}

/** Own properties only, so a field named "constructor" doesn't read from Object.prototype. */
export function readValue(values: FormValues, name: string): string | boolean {
  return Object.hasOwn(values, name) ? values[name] : "";
}

export function visibleFields(schema: FormSchema, values: FormValues): Field[] {
  return schema.fields.filter((field) =>
    Object.entries(field.showIf ?? {}).every(
      ([name, expected]) => (readValue(values, name) || false) === (expected || false),
    ),
  );
}

export function missingFields(schema: FormSchema, values: FormValues): string[] {
  return visibleFields(schema, values)
    .filter((field) => {
      const value = readValue(values, field.name);
      return field.required && (typeof value === "string" ? !value.trim() : !value);
    })
    .map((field) => field.name);
}
