import { useState } from "react";
import alignPhoto from "@/assets/How we work/step-align.webp";
import designPhoto from "@/assets/How we work/step-design.webp";
import deliverPhoto from "@/assets/How we work/step-deliver.webp";
import assurePhoto from "@/assets/How we work/step-assure.webp";
import { tr } from "@/i18n";

// `focus` keeps the people in view when a panel is narrow.
const steps = [
  {
    title: tr("Align Objectives"),
    text: tr("We sit down with your leadership and technical teams to agree what success looks like, who needs to be involved, and which rules apply, from IFC standards to local environmental law."),
    outputs: [tr("Agreed success criteria"), tr("Risk reporting framework"), tr("Project governance")],
    image: alignPhoto,
    alt: tr("Project team reviewing maps and documents around a meeting table"),
    focus: "58% 40%",
  },
  {
    title: tr("Strategic Design"),
    text: tr("Our specialists write the work programme, plan the sampling and testing, and choose the scientists and engineers who will do the job."),
    outputs: [tr("Detailed work programme"), tr("Sampling and testing plan"), tr("QA/QC protocols")],
    image: designPhoto,
    alt: tr("Two TPI specialists going over a checklist beside plant equipment"),
    focus: "68% 50%",
  },
  {
    title: tr("Disciplined Delivery"),
    text: tr("Field teams collect the data, our laboratory analyses the samples, and our engineers produce the designs and carry out the inspections."),
    outputs: [tr("Site and laboratory data"), tr("Conceptual and FEED designs"), tr("Asset inspections")],
    image: deliverPhoto,
    alt: tr("TPI field scientist taking a water measurement in a river"),
    focus: "52% 50%",
  },
  {
    title: tr("Assure & Improve"),
    text: tr("We check every result through internal quality control, proficiency testing and comparison with other laboratories, then train your team to keep the asset compliant."),
    outputs: [tr("Validated results"), tr("Records ready for audit"), tr("Training and monitoring")],
    image: assurePhoto,
    alt: tr("TPI laboratory analyst checking a sample beside a spectrophotometer"),
    focus: "26% 40%",
  },
];

// Inner width of the open panel (half the row, less its padding). Fixed, so the
// words do not re-wrap while the panel is still opening.
const openWidth = "w-[min(calc((100vw-8.25rem)/2-4.25rem),38rem)]";

/** Four photographs side by side. The chosen one opens to tell its part of the process. */
const HowWeWork = () => {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="px-4 md:px-12">
        <div className="mb-10 lg:mb-12 grid gap-5 lg:grid-cols-2 lg:items-end">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight text-balance max-w-xl">
            {tr("How We Deliver Excellence")}
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-xl lg:justify-self-end">
            {tr("Every project, from a single laboratory test to a full engineering design, goes through the same four stages.")}
          </p>
        </div>

        {/* Computers: a row of panels, one open at a time */}
        <div className="hidden lg:flex gap-3 h-[560px]">
          {steps.map((step, i) => {
            const isOpen = i === open;
            return (
              <button
                key={step.title}
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(i)}
                onMouseEnter={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                style={{ flexGrow: isOpen ? 3 : 1 }}
                className="relative basis-0 min-w-0 overflow-hidden rounded-2xl bg-graphite text-left text-white transition-[flex-grow] duration-700 ease-custom motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <img
                  src={step.image}
                  alt={step.alt}
                  loading="lazy"
                  style={{ objectPosition: step.focus }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span
                  className={`absolute inset-0 bg-gradient-to-t from-[hsl(222_89%_10%/0.94)] via-[hsl(222_89%_12%/0.55)] to-transparent transition-opacity duration-700 motion-reduce:transition-none ${isOpen ? "opacity-100" : "opacity-85"}`}
                />
                <span
                  className={`absolute inset-x-0 bottom-0 block pb-7 transition-[padding] duration-700 ease-custom motion-reduce:transition-none ${isOpen ? "px-7" : "px-4 xl:px-6"}`}
                >
                  <span
                    className={`block font-bold leading-tight tracking-tight transition-[font-size] duration-500 ease-custom motion-reduce:transition-none ${isOpen ? "text-3xl" : "text-lg xl:text-xl"}`}
                  >
                    {step.title}
                  </span>
                  <span
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-700 ease-custom motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <span className="block overflow-hidden">
                      <span className={`block pt-3 text-base leading-relaxed text-white/90 ${openWidth}`}>{step.text}</span>
                      <span className={`mt-5 flex gap-5 border-t border-white/30 pt-4 text-sm font-semibold leading-snug ${openWidth}`}>
                        {step.outputs.map((output) => (
                          <span key={output} className="flex-1">{output}</span>
                        ))}
                      </span>
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Phones and tablets: every step open */}
        <ol className="lg:hidden grid gap-4 sm:grid-cols-2">
          {steps.map((step) => (
            <li key={step.title} className="relative flex min-h-[470px] items-end overflow-hidden rounded-2xl bg-graphite text-white">
              <img
                src={step.image}
                alt={step.alt}
                loading="lazy"
                style={{ objectPosition: step.focus }}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[hsl(222_89%_10%/0.96)] from-10% via-[hsl(222_89%_12%/0.72)] via-40% to-transparent to-65%" />
              <div className="relative p-6">
                <h3 className="text-2xl font-bold">{step.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-white/90">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default HowWeWork;
