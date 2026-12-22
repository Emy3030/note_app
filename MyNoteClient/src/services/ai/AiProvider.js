/**
 * AiProvider — the contract every AI backend (OpenAI, Claude, Gemini, or
 * a future provider) must implement. Nothing outside this folder should
 * import a specific provider's SDK directly; screens depend on this
 * interface, resolved to a concrete provider via a small factory
 * (added in Phase 8, once there's an actual provider to choose).
 *
 * Left unimplemented in Phase 2 — this file exists purely to reserve
 * the architectural seam so Phase 8 doesn't require touching any UI code.
 */
export class AiProvider {
  /** @param {string} text @returns {Promise<string>} corrected text */
  async correctGrammar(text) {
    throw new Error('AiProvider.correctGrammar() not implemented');
  }

  /** @param {string} text @returns {Promise<string>} */
  async summarize(text) {
    throw new Error('AiProvider.summarize() not implemented');
  }

  /** @param {string} text @returns {Promise<string>} */
  async improveSentence(text) {
    throw new Error('AiProvider.improveSentence() not implemented');
  }
}
