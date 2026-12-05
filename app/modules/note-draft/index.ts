import { describeDraft, type NoteDraftState } from "./lib/draft-state";

export type { NoteDraftState };

/** What the note editor shows and allows for the text a Student has typed. */
export function noteDraftState(
  draft: string,
  savedBody: string | null,
  maxLength: number
): NoteDraftState {
  return describeDraft(draft, savedBody ?? "", maxLength);
}
