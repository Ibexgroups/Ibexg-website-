import Image from "next/image";
import { AnimatedSection } from "@/components/shared/animated-section";
import { SectionTitle } from "@/components/shared/section-title";
import { WHY_CHOOSE_US } from "@/lib/constants";

export function WhyChooseUs() {
  return (
    <section className="section-padding relative overflow-hidden bg-charcoal">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(212,175,55,0.16)_0%,transparent_55%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionTitle
            badge="Why Choose Us"
            title="The IBEX Advantage"
            subtitle="Partner with a company that combines nearly two decades of industry experience, a $200M+ asset portfolio, and a continuous expansion strategy."
            light
          />
        </AnimatedSection>
      </div>

      <div className="relative">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-charcoal to-transparent sm:w-24"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-charcoal to-transparent sm:w-24"
          aria-hidden="true"
        />

        <div className="brand-marquee py-2">
          <div className="brand-marquee-track flex w-max items-start">
            {[0, 1, 2].map((copy) => (
              <div
                key={copy}
                className="flex shrink-0 gap-4 pr-4 sm:gap-6 sm:pr-6"
                aria-hidden={copy > 0}
              >
                {WHY_CHOOSE_US.map((item) => (
                  <article
                    key={`${item.title}-${copy}`}
                    className="flex w-[68vw] max-w-[280px] shrink-0 flex-col sm:w-[280px]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold/25 bg-charcoal-light">
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 68vw, 280px"
                      />
                    </div>
                    <h3 className="mt-3 line-clamp-2 flex h-12 items-center justify-center text-center font-heading text-sm font-semibold leading-snug text-white sm:h-14 sm:text-base">
                      {item.title}
                    </h3>
                    <p className="mt-1 line-clamp-3 h-[3.75rem] text-center text-xs leading-relaxed text-[#B8C0CC] sm:h-16 sm:text-sm">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
