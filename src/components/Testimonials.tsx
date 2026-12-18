import { testimonials } from "@/lib/data";
import Section from "./Section";

export default function Testimonials() {
  return (
    <Section title="From people I’ve worked with.">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {testimonials.map((testimonial) => (
          <figure key={testimonial.author}>
            <blockquote className="text-lg leading-relaxed">“{testimonial.quote}”</blockquote>
            <figcaption className="mt-5 text-sm">
              <span className="block font-medium">{testimonial.author}</span>
              <span className="block text-muted">{testimonial.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
