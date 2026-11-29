/**
 * Tiny className combiner. Filters out falsy values and joins the rest.
 * Keeps zero external dependencies while handling conditional classes cleanly.
 */
export function cn(...inputs: Array<string | false | null | undefined>): string {
  return inputs.filter(Boolean).join(" ");
}
