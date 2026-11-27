# Fulala

A Phoenix 1.8 skeleton waiting for the Svelte/Inertia layer its folder name promises.

**Reviewed 2026-11-27** · 2026-05-29 → 2026-05-29 · 1 commit

- **What it is** — Elixir app with Ecto, LiveView, telemetry, and a generated page controller; no domain code yet.
- **Focus** — Establish a runnable OTP base before attaching the frontend the project was named for.
- **Learning outcome** — Serve `localhost:4000` from a stock endpoint with code reloading and a precommit alias.
- **Innovation** — `mix.exs` pins `precommit: :test` through `cli/0`, so the alias always runs against the test database rather than dev data.
- **Build** — one-day build, 1 commit

## Screenshots / evidence

No captured visual surface — stock Phoenix skeleton; no feature screen was committed.

## Run

```bash
mix setup
mix phx.server
iex -S mix phx.server
```

## Details

- `AGENTS.md` pins Phoenix 1.8 idioms for later work: `<Layouts.app>`, `to_form/2`, LiveView streams, and colocated hooks.
