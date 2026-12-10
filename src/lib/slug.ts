/** A name as a lowercase id with no spaces, for tab values and element ids. */
export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
