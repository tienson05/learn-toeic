/** Lỗi có mã HTTP – error handler trả về đúng status và message cho client (với status < 500). */
export class HttpError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = 'HttpError';
  }
}
