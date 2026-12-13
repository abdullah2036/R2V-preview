/** An error with an HTTP status and an Arabic message safe to show the user. */
export class HttpError extends Error {
  constructor(public status: number, message: string) { super(message); }
}
