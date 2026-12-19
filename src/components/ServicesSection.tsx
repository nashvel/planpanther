import { SERVICES } from '../data/planpantherData';

export function ServicesSection() {
  return (
    <section
      id="services"
      className="py-14 sm:py-20 lg:py-24 bg-[#F7F5F0] border-b border-[#E4E0D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="max-w-[680px] mb-8 sm:mb-12">
          <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.12em] text-[#0074C8] mb-3">
            WHAT WE DO · END-TO-END BID PREPARATION
          </p>
          <h2 className="font-display text-[30px] sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.02em] leading-[1.15] text-[#18181B]">
            We do the hard work so you don&apos;t have to.
          </h2>
          <p className="mt-3.5 sm:mt-4 text-base sm:text-lg leading-[1.6] font-normal text-[#52525B]">
            From spotting active commercial invitations in your service territory to
            delivering verified quantities and GC bidder contacts, every step is built
            for Division 09 flooring teams.
          </p>
        </div>

        {/* Clean 3x2 Flat White Card Grid with 2px Cobalt Top-Border Hover Accent */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.index}
              className="group relative bg-[#FFFFFF] border border-[#E4E0D8] rounded-[8px] p-6 sm:p-8 overflow-hidden transition-colors duration-150 hover:border-[#CBC5B9]"
            >
              {/* Signature 2px cobalt top rule revealed smoothly on hover */}
              <span
                className="absolute top-0 inset-x-0 h-[2px] bg-[#0074C8] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200"
                aria-hidden="true"
              />

              <p className="text-[13px] font-medium tracking-[0.08em] text-[#0074C8]">
                <span className="font-mono tabular-nums">{service.index}</span> / {service.tag}
              </p>

              <h3 className="mt-4 font-display text-xl font-semibold text-[#18181B]">
                {service.title}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#18181B] font-normal">
                {service.description}
              </p>

              <p className="mt-3.5 pt-3.5 border-t border-[#E4E0D8] text-[15px] leading-relaxed text-[#52525B]">
                {service.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
