/**
 * AiProvider — the contract every AI backend (OpenAI, Claude, Gemini, or
 * a future provider) must implement. Nothing outside this folder should
 * import a specific provider's SDK directly; screens depend on this
 * interface, resolved to a concrete provider via a small factory
 * (added in Phase 8, once there's an actual provider to choose).
 *
 * Left unimplemented for now — this file exists purely to reserve the
 * architectural seam so Phase 8 doesn't require touching any UI code.
 */
export abstract class AiProvider {
  abstract correctGrammar(text: string): Promise<string>;
  abstract summarize(text: string): Promise<string>;
  abstract improveSentence(text: string): Promise<string>;
}
