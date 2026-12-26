import type { Testimonial } from '@/types/content';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SwipeRow } from '@/components/ui/SwipeRow';
import { TestimonialCard } from '@/components/cards/TestimonialCard';

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
  index?: number;
  tone?: 'default' | 'raised';
}

export function TestimonialsSection({ testimonials, index, tone }: TestimonialsSectionProps) {
  if (testimonials.length === 0) return null;
  return (
    <Section aria-labelledby="testimonials-title" tone={tone}>
      <Container>
        <SectionHeading
          id="testimonials-title"
          index={index}
          eyebrow="Member stories"
          title="Real people. Real progress."
          description="What our members say about training with us."
        />
        <SwipeRow gridFrom="lg" gridClassName="lg:grid-cols-3" label="Testimonials">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i} />
          ))}
        </SwipeRow>
      </Container>
    </Section>
  );
}
