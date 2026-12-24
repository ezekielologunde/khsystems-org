"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { managedCareOrganizations } from "@/lib/content/company";

/**
 * The Maryland Medicaid plans we accept, moving slowly across the page. CSS only; stops on hover,
 * has a pause button (WCAG 2.2.2) and is static under reduced motion. The list is repeated once
 * for the seamless loop, and the copy is hidden from screen readers.
 * Plan names are set as text: the plans' logos are their trademarks, so add them only with permission.
 */
export function PlanMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="flex items-center gap-3">
      <div
        className="marquee-viewport min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]"
        data-paused={paused}
      >
        <ul className="marquee-track flex w-max items-center py-2">
          {[0, 1].map((copy) =>
            managedCareOrganizations.map((plan) => (
              <li
                key={`${copy}-${plan}`}
                aria-hidden={copy === 1}
                className="whitespace-nowrap pr-14 font-heading text-xl font-bold text-secondary sm:text-2xl"
              >
                {plan}
              </li>
            ))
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
