/** The data one use case page is built from, all of it from one real recording's runs. */

/** A ready-made and the steps inside it, by their names in the app. */
export type ReadyMade = { name: string; when: string; steps: string[]; body: string };

/** One folder of the recording's Library and the files in it. `count` when not all are named. */
export type LibraryFolder = { folder: string; files: string[]; count?: number };

/** A transcript line as takewon wrote it: its time label, seconds into the clip, and words. */
export type TranscriptLine = { at: string; t: number; text: string };
