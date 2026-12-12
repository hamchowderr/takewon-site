import { FileIcon, FolderIcon, FolderOpenIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LibraryFolder } from "./types";

/**
 * The recording's whole Library, every folder it filled, with this tab's folder open on its files
 * and the rest showing how many they hold. `source` is the recording's name in the Library.
 */
export function LibraryTree({ open, library, source }: { open: string; library: LibraryFolder[]; source: string }) {
  const top = (f: string) => (f.startsWith("Finished/") ? "Finished" : f);
  const firstFinished = library.findIndex((d) => top(d.folder) === "Finished");
  return (
    <div className="mt-7">
      <div className="flex items-center gap-2 text-[12px] leading-snug text-[rgb(243_243_246/.6)]">
        <span className="font-mono">Library</span>
        <span aria-hidden="true">·</span>
        <span>Everything from {source}</span>
      </div>
      <ul className="mt-3 flex flex-col gap-1 font-mono text-[12.5px] leading-snug" aria-label="The recording's folders in the Library">
        {library.map((d, i) => {
          const isOpen = d.folder === open;
          const group = top(d.folder);
          const showGroup = i === firstFinished;
          const name = group === "Finished" ? d.folder.slice(9) : d.folder;
          return (
            <li key={d.folder} className={group === "Finished" ? "pl-0" : undefined} aria-current={isOpen ? "true" : undefined}>
              {showGroup ? (
                <div className="flex items-center gap-2 py-0.5 text-[rgb(243_243_246/.6)]">
                  <FolderOpenIcon aria-hidden="true" className="size-3.5 shrink-0" />
                  Finished
                </div>
              ) : null}
              <div
                className={cn(
                  "flex min-w-0 items-center gap-2 py-0.5",
                  group === "Finished" && "pl-5",
                  isOpen ? "text-[#b9adff]" : "text-[rgb(243_243_246/.6)]",
                )}
              >
                {isOpen ? <FolderOpenIcon aria-hidden="true" className="size-3.5 shrink-0" /> : <FolderIcon aria-hidden="true" className="size-3.5 shrink-0" />}
                <span className="truncate">{name}</span>
                {isOpen ? null : <span className="ml-auto shrink-0 tabular-nums">{d.count ?? d.files.length}</span>}
              </div>
              {isOpen ? (
                <ul className={cn("mt-1 mb-1.5 flex flex-col gap-1.5 border-l border-white/12 pl-3.5 font-sans text-[14px]", group === "Finished" ? "ml-[27px]" : "ml-[7px]")}>
                  {d.files.map((f) => (
                    <li key={f} className="flex min-w-0 items-center gap-2 text-[#f3f3f6]">
                      <FileIcon aria-hidden="true" className="size-3.5 shrink-0 text-[#b9adff]" />
                      <span className="truncate" title={f}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
