export type NoteDraftState = {
  length: number;
  tooLong: boolean;
  canSave: boolean;
};

export function describeDraft(
  draft: string,
  savedBody: string,
  maxLength: number
): NoteDraftState {
  const trimmed = draft.trim();
  const length = trimmed.length;
  const tooLong = length > maxLength;
  return {
    length,
    tooLong,
    canSave: length > 0 && !tooLong && trimmed !== savedBody.trim(),
  };
}
