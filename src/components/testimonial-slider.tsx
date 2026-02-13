"use client";

import { useEffect, useMemo, useState } from "react";

type Testimonial = {
  name: string;
  role: string;
  company: string;
  quote: string;
};

type TestimonialSliderProps = {
  items: Testimonial[];
};

export function TestimonialSlider({ items }: TestimonialSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const safeItems = useMemo(() => (items.length > 0 ? items : []), [items]);

  useEffect(() => {
    if (safeItems.length < 2) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safeItems.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [safeItems.length]);

  if (safeItems.length === 0) {
    return null;
  }

  return (
    <div className="section-card rounded-3xl p-6 md:p-8">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h3 className="text-2xl font-semibold tracking-tight text-primary">
          Client Testimonials
        </h3>
        <div className="flex items-center gap-2">
          {safeItems.map((item, index) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 w-7 rounded-full transition ${
                activeIndex === index ? "bg-indigo-400" : "bg-slate-400/35 hover:bg-slate-500/45"
              }`}
              aria-label={`Show testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="panel-soft-strong overflow-hidden rounded-2xl p-5">
        <article
          key={`${safeItems[activeIndex].name}-${activeIndex}`}
          className="transition-opacity duration-500"
        >
          <p className="text-base text-muted">
            &ldquo;{safeItems[activeIndex].quote}&rdquo;
          </p>
          <p className="mt-5 text-sm font-semibold text-primary">
            {safeItems[activeIndex].name}
          </p>
          <p className="text-sm text-muted">
            {safeItems[activeIndex].role}, {safeItems[activeIndex].company}
          </p>
        </article>
      </div>
    </div>
  );
}
