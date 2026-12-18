import type { FormSchema, FormValues } from "./form-schema";

type FormExample = { schema: FormSchema; startValues: FormValues };

/** Start values switch on a conditional field, so visitors see one without hunting for it. */
export const formExamples: FormExample[] = [
  {
    startValues: { mode: "Flight" },
    schema: {
      title: "Travel request",
      fields: [
        { name: "city", label: "Where to?", type: "text", required: true },
        { name: "mode", label: "Getting there by", type: "select", options: ["Train", "Flight", "Car"] },
        { name: "airport", label: "Departure airport", type: "text", required: true, showIf: { mode: "Flight" } },
        { name: "hotel", label: "I need a hotel", type: "checkbox" },
        { name: "nights", label: "How many nights?", type: "number", showIf: { hotel: true } },
      ],
    },
  },
  {
    startValues: { where: "Phone app" },
    schema: {
      title: "Bug report",
      fields: [
        { name: "summary", label: "What went wrong?", type: "text", required: true },
        { name: "where", label: "Where did it happen?", type: "select", options: ["Website", "Phone app"] },
        { name: "phone", label: "Phone model", type: "text", showIf: { where: "Phone app" } },
        { name: "blocked", label: "I can’t work until it’s fixed", type: "checkbox" },
      ],
    },
  },
  {
    startValues: { guests: true },
    schema: {
      title: "Event sign-up",
      fields: [
        { name: "name", label: "Your name", type: "text", required: true },
        { name: "guests", label: "I’m bringing guests", type: "checkbox" },
        { name: "count", label: "How many guests?", type: "number", required: true, showIf: { guests: true } },
        { name: "meal", label: "Meal", type: "select", options: ["Anything", "Vegetarian", "Vegan"] },
      ],
    },
  },
];
