/**
 * BibleProvider — the contract for Bible reference recognition, lookup,
 * and autocomplete. Per project decision, the primary implementation
 * (Phase 9) reads from a local, bundled Bible database — this interface
 * exists so AI is only ever consulted for disambiguating an incomplete
 * reference, never for retrieving verse text.
 *
 * Left unimplemented for now — reserves the seam for Phase 9.
 */
export interface BibleReferenceMatch {
  reference: string;
  start: number;
  end: number;
}

export abstract class BibleProvider {
  abstract detectReferences(text: string): Promise<BibleReferenceMatch[]>;
  /** e.g. "John 3:16" */
  abstract getVerse(reference: string): Promise<string>;
  /** e.g. "Jn 3" */
  abstract autocomplete(partialReference: string): Promise<string[]>;
}
