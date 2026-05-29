/**
 * Effect-TS API Client
 *
 * Type-safe HTTP layer wrapping Inertia's router.
 * Every API call is an Effect<A, E, R> — lazy, composable, and traceable.
 */
import { Effect, pipe } from "effect";
import { router } from "@inertiajs/svelte";

/** Branded error types for explicit error tracking */
export class NetworkError {
  readonly _tag = "NetworkError" as const;
  constructor(
    readonly message: string,
    readonly status?: number,
  ) {}
}

export class ValidationError {
  readonly _tag = "ValidationError" as const;
  constructor(readonly errors: Record<string, string[]>) {}
}

export class NotFoundError {
  readonly _tag = "NotFoundError" as const;
  constructor(readonly resource: string) {}
}

/** Type-safe Inertia visit wrapped in Effect */
export const visit = (
  url: string,
  options?: Parameters<typeof router.visit>[1],
): Effect.Effect<void, NetworkError> =>
  Effect.async<void, NetworkError>((resume) => {
    router.visit(url, {
      ...options,
      onSuccess: () => resume(Effect.succeed(undefined)),
      onError: (errors) =>
        resume(
          Effect.fail(
            new NetworkError(
              `Visit to ${url} failed`,
              typeof errors === "object" ? 422 : undefined,
            ),
          ),
        ),
    });
  });

/** POST with form data, tracking validation errors explicitly */
export const submitForm = <T extends Record<string, unknown>>(
  url: string,
  data: T,
): Effect.Effect<void, NetworkError | ValidationError> =>
  Effect.async<void, NetworkError | ValidationError>((resume) => {
    router.post(url, data as any, {
      onSuccess: () => resume(Effect.succeed(undefined)),
      onError: (errors) => {
        if (typeof errors === "object" && errors !== null) {
          resume(
            Effect.fail(
              new ValidationError(errors as Record<string, string[]>),
            ),
          );
        } else {
          resume(Effect.fail(new NetworkError(`POST to ${url} failed`)));
        }
      },
    });
  });

/** Execute an Effect and handle errors with a fallback */
export const runWithFallback = <A, E>(
  effect: Effect.Effect<A, E>,
  onError: (error: E) => void,
): Promise<void> =>
  Effect.runPromise(
    pipe(
      effect,
      Effect.catchAll((error) =>
        Effect.sync(() => {
          onError(error);
        }),
      ),
    ),
  );
