"use client";

import { useRef, type CSSProperties } from "react";
import { Check, Minus } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { COMPARE, COMPARE_TITLE } from "@/lib/pricing";
import { useReveal } from "./useReveal";

/** shadcn Table, kept in the page's look: no row lines or hover tint, and answers wrap on small screens. */
const ROW = "border-0 hover:bg-transparent";
const CELL = "h-auto whitespace-normal";

/** A check on takewon's answer, a dash on the typical app's. */
function Mark({ us }: { us?: boolean; v?: string }) {
  return (
    <span className={us ? "pr-mark is-us" : "pr-mark"} aria-hidden="true">
      {us ? <Check size={13} strokeWidth={3} /> : <Minus size={13} strokeWidth={3} />}
    </span>
  );
}

/** The comparison table: its takewon column washing in from the top and the rows settling one after another. */
export function CompareTable() {
  const ref = useRef<HTMLTableElement>(null);
  const { shown, armed } = useReveal(ref, { amount: 0.2 });
  return (
    <section data-clip="Compare" className="pr-sec pr-cmp" aria-labelledby="cmp-title">
      <div className="wrap">
        <h2 className="pr-h2 is-center" id="cmp-title">
          {COMPARE_TITLE}
        </h2>
        <div className="pr-cmp-wrap">
          <Table ref={ref} className="pr-cmp-table" data-shown={shown ? "" : undefined} data-armed={armed ? "" : undefined}>
            <TableHeader>
              <TableRow className={ROW}>
                <TableHead scope="col" className={CELL}>
                  <span className="sr">Feature</span>
                </TableHead>
                <TableHead scope="col" className={CELL}>
                  Typical clipping app
                </TableHead>
                <TableHead scope="col" className={cn(CELL, "is-us")}>
                  takewon
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {COMPARE.map(([k, them, us], i) => (
                <TableRow key={k} className={ROW} style={{ "--i": i } as CSSProperties}>
                  <TableHead scope="row" className={CELL}>
                    {k}
                  </TableHead>
                  <TableCell className={CELL}>
                    <Mark v={them} /> {them}
                  </TableCell>
                  <TableCell className={cn(CELL, "is-us")}>
                    <Mark us v={us} /> {us}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  );
}
