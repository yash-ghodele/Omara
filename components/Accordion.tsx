"use client";

import { useState } from "react";
import { Minus, Plus } from "@phosphor-icons/react";

export interface AccordionEntry {
  id: string;
  title: string;
  body: string;
  meta?: string;
}

interface AccordionProps {
  items: AccordionEntry[];
  allowMultiple?: boolean;
  defaultOpenIds?: string[];
}

export function Accordion({
  items,
  allowMultiple = false,
  defaultOpenIds = [],
}: AccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenIds);

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (isOpen) return prev.filter((item) => item !== id);
      return allowMultiple ? [...prev, id] : [id];
    });
  };

  return (
    <div className="divide-line border-line divide-y border-y">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const panelId = `accordion-panel-${item.id}`;
        const buttonId = `accordion-trigger-${item.id}`;

        return (
          <div key={item.id} className="py-1">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="hover:text-teal flex min-h-12 w-full items-center justify-between gap-4 py-4 text-left transition-colors"
              >
                <span className="text-ink font-sans text-base font-extrabold md:text-lg">
                  {item.title}
                </span>
                <span
                  aria-hidden="true"
                  className="border-teal/35 text-teal inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border"
                >
                  {isOpen ? (
                    <Minus size={16} weight="light" />
                  ) : (
                    <Plus size={16} weight="light" />
                  )}
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pr-10 pb-5"
            >
              <p className="text-stone text-sm leading-[1.65] md:text-base">
                {item.body}
              </p>
              {item.meta ? (
                <p className="text-teal mt-2 text-xs font-medium">
                  {item.meta}
                </p>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
