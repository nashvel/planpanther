import { FLOOR_FINISHES, PROCESS_STEPS } from '../data/planpantherData';

export function ProcessAndFinishes() {
  return (
    <section
      id="process"
      className="py-14 sm:py-20 lg:py-24 bg-[#F7F5F0] border-b border-[#E4E0D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Process Header */}
        <div className="max-w-[680px] mb-8 sm:mb-12">
          <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.12em] text-[#0074C8] mb-3">
            OUR PROCESS · SIMPLE WORKFLOW
          </p>
          <h2 className="font-display text-[30px] sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.02em] leading-[1.15] text-[#18181B]">
            From plans to possibilities.
          </h2>
          <p className="mt-3.5 sm:mt-4 text-base sm:text-lg leading-[1.6] font-normal text-[#52525B]">
            A direct four-step rhythm designed around how commercial flooring estimators
            actually work under bid deadlines.
          </p>
        </div>

        {/* 4-Column Horizontal Step Bar with Signature 2px Solid Cobalt Top Rules */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-[#FFFFFF] border border-[#E4E0D8] border-t-2 border-t-[#0074C8] rounded-[8px] p-6 sm:p-7"
            >
              <span className="font-mono tabular-nums text-[14px] font-medium text-[#0074C8]">
                {step.number}
              </span>
              <h3 className="mt-3 sm:mt-3.5 font-display text-xl font-semibold text-[#18181B]">
                {step.title}
              </h3>
              <p className="mt-2.5 sm:mt-3 text-[15px] leading-relaxed text-[#52525B]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Compact, Flat All Floor Finishes Supported 4x2 Scope Strip */}
        <div className="mt-10 sm:mt-14 bg-[#FFFFFF] border border-[#E4E0D8] rounded-[8px] overflow-hidden">
          <div className="px-5 sm:px-7 py-4 border-b border-[#E4E0D8] bg-[#FAF9F6] flex flex-wrap items-center justify-between gap-2 sm:gap-3">
            <h3 className="font-display text-[18px] sm:text-[19px] font-semibold text-[#18181B]">
              All Floor Finishes Supported
            </h3>
            <span className="text-[13px] sm:text-[14px] font-medium text-[#52525B]">
              CSI Division 09 · Flooring, Base &amp; Transitions
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 divide-[#E4E0D8]">
            {FLOOR_FINISHES.map((finish, index) => {
              const borderClasses = [
                'p-5 sm:p-6',
                index >= 4 ? 'lg:border-t lg:border-[#E4E0D8]' : '',
                index % 4 !== 0 ? 'lg:border-l lg:border-[#E4E0D8]' : '',
                index >= 2 ? 'sm:border-t sm:border-[#E4E0D8] lg:border-t-0' : '',
                index % 2 !== 0 ? 'sm:border-l sm:border-[#E4E0D8]' : '',
              ].join(' ');

              return (
                <div key={finish.name} className={borderClasses}>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-[16px] sm:text-[17px] font-semibold text-[#18181B]">
                      {finish.name}
                    </span>
                    <span className="font-mono tabular-nums text-[12px] font-medium text-[#0074C8]">
                      {finish.csi}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[14.5px] sm:text-[15px] leading-relaxed text-[#52525B]">
                    {finish.note}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
