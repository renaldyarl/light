export interface InterestSubmission {
  role: string;
  name: string;
  contact: string;
  message: string;
}

/**
 * Client-only stub for the Join form.
 *
 * TODO(backend): send `submission` to the backend the user picks (CLAUDE.md "Open questions" #2).
 * Until then nothing leaves the browser.
 */
export function submitInterest(submission: InterestSubmission): Promise<InterestSubmission> {
  return Promise.resolve(submission);
}
