"use client";

import { useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { managedCareOrganizations } from "@/lib/content/company";

// Each file comes from the plan's own website. A plan without one shows its name as text.
const LOGOS: Record<string, { src: string; width: number; height: number; className: string }> = {
  "Aetna Better Health": { src: "/images/plans/aetna.svg", width: 247, height: 70, className: "h-12" },
  "CareFirst BlueCross BlueShield Community Health Plan Maryland": { src: "/images/plans/carefirst.png", width: 3001, height: 1241, className: "h-16" },
  "Jai Medical Systems": { src: "/images/plans/jai.png", width: 1187, height: 364, className: "h-12" },
  "Kaiser Permanente": { src: "/images/plans/kaiser.svg", width: 374, height: 42, className: "h-7" },
  "Maryland Physicians Care": { src: "/images/plans/mpc.svg", width: 792, height: 365, className: "h-16" },
  "MedStar Family Choice": { src: "/images/plans/medstar.svg", width: 191, height: 77, className: "h-16" },
  "Priority Partners": { src: "/images/plans/priority-partners.png", width: 1024, height: 288, className: "h-12" },
  "Wellpoint Maryland": { src: "/images/plans/wellpoint.svg", width: 136, height: 44, className: "h-11" },
};

/**
 * The Maryland Medicaid plans we accept, moving slowly across the page. CSS only; stops on hover,
 * has a pause button (WCAG 2.2.2). The list is repeated once for the seamless loop, and the copy is
 * hidden from screen readers. Under reduced motion it is a static, wrapped list without the copy.
 * The logos are the plans' trademarks: KHS needs their permission to show them.
 */
export function PlanMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="flex items-center gap-3">
      <div
        className="marquee-viewport min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] motion-reduce:[mask-image:none]"
        data-paused={paused}
      >
        <ul className="marquee-track flex w-max items-center py-2 motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:gap-x-10 motion-reduce:gap-y-6">
          {[0, 1].map((copy) =>
            managedCareOrganizations.map((plan) => {
              const logo = LOGOS[plan];
              return (
                <li
                  key={`${copy}-${plan}`}
                  aria-hidden={copy === 1}
                  className={`flex shrink-0 items-center whitespace-nowrap pr-14 motion-reduce:max-w-full motion-reduce:whitespace-normal motion-reduce:pr-0 ${
                    copy === 1 ? "motion-reduce:hidden" : ""
                  }`}
                >
                  {logo ? (
                    // Kaiser publishes a white logo only, so it sits on their blue.
                    <span className={plan === "Kaiser Permanente" ? "rounded-lg bg-[#006ba6] px-5 py-3" : undefined}>
                      <Image
                        src={logo.src}
                        alt={plan}
                        width={logo.width}
                        height={logo.height}
                        loading="eager"
                        className={`w-auto max-w-none ${logo.className}`}
                      />
                    </span>
                  ) : (
                    <span className="font-heading text-xl font-bold text-secondary sm:text-2xl">{plan}</span>
                  )}
                </li>
              );
            })
          )}
        </ul>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play the moving list of plans" : "Pause the moving list of plans"}
        className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:hidden"
      >
        {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
      </button>
    </div>
  );
}
