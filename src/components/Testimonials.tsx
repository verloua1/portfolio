import { testimonials } from "@/lib/data";
import Section from "./Section";

export default function Testimonials() {
  return (
    <Section title="From people I worked with">
      {testimonials.map((testimonial) => (
        <figure
          key={testimonial.author}
          className="grid gap-x-12 gap-y-4 border-t border-line py-6 sm:py-8 lg:grid-cols-[18rem_1fr]"
        >
          <figcaption className="order-2 lg:order-1">
            <span className="block font-semibold">{testimonial.author}</span>
            <span className="block text-small text-muted">{testimonial.role}</span>
          </figcaption>
          <blockquote className="order-1 max-w-2xl text-lg sm:text-xl sm:leading-relaxed lg:order-2">
            “{testimonial.quote}”
          </blockquote>
        </figure>
      ))}
    </Section>
  );
}
