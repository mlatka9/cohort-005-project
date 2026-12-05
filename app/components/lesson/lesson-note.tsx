import { useState } from "react";
import { useFetcher } from "react-router";
import { MAX_NOTE_LENGTH } from "~/lib/notes";
import { noteDraftState } from "~/modules/note-draft";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { Textarea } from "~/components/ui/textarea";
import { Bookmark, BookmarkCheck, NotebookPen } from "lucide-react";
import { formatRelativeTime } from "~/lib/utils";
import type { Route } from "../../routes/+types/courses.$slug.lessons.$lessonId";

export function BookmarkToggle({ bookmarked }: { bookmarked: boolean }) {
  const fetcher = useFetcher<{ ok: boolean }>();
  const isSaving = fetcher.state !== "idle";

  return (
    <fetcher.Form method="post">
      <input type="hidden" name="intent" value="toggle-bookmark" />
      <Button type="submit" variant="outline" size="sm" disabled={isSaving}>
        {bookmarked ? (
          <BookmarkCheck className="mr-1.5 size-4" />
        ) : (
          <Bookmark className="mr-1.5 size-4" />
        )}
        {bookmarked ? "Bookmarked" : "Bookmark"}
      </Button>
    </fetcher.Form>
  );
}

export function LessonNote({
  note,
}: {
  note: Route.ComponentProps["loaderData"]["note"];
}) {
  const { fetcher, isSaving, error, draft, setDraft, draftState, justSaved } =
    useNoteForm(note?.body ?? null);

  return (
    <Card className="mb-8">
      <CardContent className="space-y-3 pt-6">
        <div className="flex items-center gap-2">
          <NotebookPen className="size-4 text-muted-foreground" />
          <h2 className="font-semibold">Your notes</h2>
        </div>

        <fetcher.Form method="post" className="space-y-3">
          <input type="hidden" name="intent" value="save-note" />
          <Textarea
            name="body"
            rows={6}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Only you can read this."
            className="resize-y"
          />
          <div className="flex items-center gap-3">
            <Button
              type="submit"
              size="sm"
              disabled={isSaving || !draftState.canSave}
            >
              {isSaving ? "Saving..." : "Save"}
            </Button>
            <NoteStatus
              error={error}
              justSaved={justSaved}
              updatedAt={note?.updatedAt}
            />
            <NoteCounter
              length={draftState.length}
              tooLong={draftState.tooLong}
            />
          </div>
        </fetcher.Form>
      </CardContent>
    </Card>
  );
}

function NoteStatus({
  error,
  justSaved,
  updatedAt,
}: {
  error: string | undefined;
  justSaved: boolean;
  updatedAt: string | undefined;
}) {
  if (error) return <span className="text-sm text-red-600">{error}</span>;
  if (justSaved) return <span className="text-xs text-green-700">Saved</span>;
  if (!updatedAt) return null;
  return (
    <span suppressHydrationWarning className="text-xs text-muted-foreground">
      Last edited {formatRelativeTime(updatedAt)}
    </span>
  );
}

function NoteCounter({
  length,
  tooLong,
}: {
  length: number;
  tooLong: boolean;
}) {
  return (
    <span
      className={`ml-auto text-xs ${tooLong ? "text-red-600" : "text-muted-foreground"}`}
    >
      {length.toLocaleString("en")} / {MAX_NOTE_LENGTH.toLocaleString("en")}
    </span>
  );
}

function useNoteForm(savedBody: string | null) {
  const fetcher = useFetcher<{ ok: boolean; error?: string }>();
  const [draft, setDraft] = useState(savedBody ?? "");
  const draftState = noteDraftState(draft, savedBody, MAX_NOTE_LENGTH);
  const justSaved =
    fetcher.state === "idle" &&
    fetcher.data?.ok === true &&
    !draftState.canSave;
  return {
    fetcher,
    isSaving: fetcher.state !== "idle",
    error: fetcher.data?.error,
    draft,
    setDraft,
    draftState,
    justSaved,
  };
}
