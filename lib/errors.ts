export class AppError extends Error {
  status: number;
  code: string;
  details?: Record<string, unknown>;

  constructor(
    message: string,
    options: {
      status?: number;
      code?: string;
      details?: Record<string, unknown>;
      cause?: unknown;
    } = {},
  ) {
    super(message, { cause: options.cause });
    this.name = "AppError";
    this.status = options.status ?? 500;
    this.code = options.code ?? "APP_ERROR";
    this.details = options.details;
  }
}

export function normalizeError(error: unknown) {
  if (error instanceof AppError) {
    return {
      message: error.message,
      status: error.status,
      code: error.code,
      details: error.details,
    };
  }

  if (error instanceof Error) {
    return {
      message: error.message,
      status: 500,
      code: "UNHANDLED_ERROR",
    };
  }

  return {
    message: "Unexpected error",
    status: 500,
    code: "UNHANDLED_ERROR",
  };
}
