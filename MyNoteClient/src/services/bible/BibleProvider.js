/**
 * BibleProvider — the contract for Bible reference recognition, lookup,
 * and autocomplete. Per project decision, the primary implementation
 * (Phase 9) reads from a local, bundled Bible database — this interface
 * exists so AI is only ever consulted for disambiguating an incomplete
 * reference, never for retrieving verse text.
 *
 * Left unimplemented in Phase 2 — reserves the seam for Phase 9.
 */
export class BibleProvider {
  /** @param {string} text @returns {Promise<Array<{reference: string, start: number, end: number}>>} */
  async detectReferences(text) {
    throw new Error('BibleProvider.detectReferences() not implemented');
  }

  /** @param {string} reference e.g. "John 3:16" @returns {Promise<string>} verse text */
  async getVerse(reference) {
    throw new Error('BibleProvider.getVerse() not implemented');
  }

  /** @param {string} partialReference e.g. "Jn 3" @returns {Promise<string[]>} suggestions */
  async autocomplete(partialReference) {
    throw new Error('BibleProvider.autocomplete() not implemented');
  }
}
