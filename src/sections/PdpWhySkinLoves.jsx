import React, { useEffect, useRef } from 'react';

/**
 * Block 2: "Why Skin Loves This" — Editorial Image & Ingredient Benefit Grid/Carousel
 * - Clean, unobstructed top photograph (zero overlay scrims or text on the image).
 * - Generous left-aligned text block below each photo for title + full benefit explanation.
 * - Desktop (1024px+): 4-column grid.
 * - Mobile & Tablet (< 1024px): Horizontal peeking snap carousel aligned with section padding.
 */
export default function PdpWhySkinLoves({ product }) {
  const benefits = product?.visualBenefits || [];
  const scrollerRef = useRef(null);

  useEffect(() => {
    if (scrollerRef.current) {
      scrollerRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [product?.id]);

  if (!benefits.length) return null;

  return (
    <section
      className="py-8 sm:py-10 lg:py-11 bg-[#fbf9eb] border-t border-[#eae2da]/70"
      aria-labelledby="why-skin-loves-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
        <h2
          id="why-skin-loves-heading"
          className="font-editorial text-3xl sm:text-4xl text-[#1f2421] text-center"
        >
          Why Skin Loves This
        </h2>

        <div
          ref={scrollerRef}
          className="grid grid-flow-col auto-cols-[62%] sm:auto-cols-[44%] lg:grid-flow-row lg:grid-cols-4 gap-4 sm:gap-5 xl:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar"
        >
          {benefits.map((benefit) => (
            <article
              key={benefit.id}
              className="group snap-start flex flex-col text-left"
            >
              {/* Clean Rounded Image Frame (Zero Text Overlay) */}
              <div className="aspect-[4/3.6] rounded-2xl overflow-hidden bg-[#eae2da]/50 shadow-[0_8px_22px_rgba(31,36,33,0.06)]">
                <img
                  src={benefit.image}
                  alt={benefit.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out motion-reduce:transition-none group-hover:scale-[1.03]"
                />
              </div>

              {/* Generous Editorial Text Space Below Image */}
              <div className="pt-3.5 sm:pt-4 space-y-1.5">
                <h3 className="font-editorial text-xl sm:text-[22px] text-[#1f2421] leading-snug">
                  {benefit.title}
                </h3>
                <p className="font-sans text-[13px] sm:text-sm text-[#525854] leading-[1.65]">
                  {benefit.originNote || benefit.skinFeel || benefit.subline}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
