# ── STAGE 1: Build Frontend Assets ──
FROM oven/sh-bun:1.1.32 AS assets-builder

WORKDIR /app/assets

# Copy package files and install dependencies
COPY assets/package.json assets/bun.lockb ./
RUN bun install --frozen-lockfile

# Copy source assets and config files
COPY assets/js ./js
COPY assets/css ./css
COPY assets/tsconfig.json assets/vite.config.ts assets/svelte.config.js assets/env.d.ts ./

# Build assets into priv/static/assets
RUN bun run build

# ── STAGE 2: Build Phoenix Release ──
FROM hexpm/elixir:1.19.5-erlang-28.0-debian-bookworm-20240904-slim AS builder

# Install build dependencies
RUN apt-get update -y && apt-get install -y build-essential git curl \
    && apt-get clean && rm -f /var/lib/apt/lists/*_*

WORKDIR /app

# Install Hex and Rebar
RUN mix local.hex --force && mix local.rebar --force

# Set build environment
ENV MIX_ENV="prod"

# Copy dependency configuration
COPY mix.exs mix.lock ./
RUN mix deps.get --only $MIX_ENV
RUN mix deps.compile

# Copy config files
COPY config/config.exs config/prod.exs ./config/
COPY config/runtime.exs ./config/runtime.exs

# Copy assets from Stage 1 into the release builder
COPY priv/static ./priv/static
COPY --from=assets-builder /app/priv/static/assets ./priv/static/assets

# Digest static assets
RUN mix phx.digest

# Copy source code and compile/release
COPY lib ./lib
COPY rel ./rel
RUN mix compile
RUN mix release

# ── STAGE 3: Production Runner ──
FROM debian:bookworm-slim AS runner

RUN apt-get update -y && apt-get install -y libstdc++6 openssl libssl-dev ca-certificates locales curl \
    && apt-get clean && rm -f /var/lib/apt/lists/*_*

# Set locale
RUN sed -i '/en_US.UTF-8/s/^# //g' /etc/locale.gen && locale-gen
ENV LANG="en_US.UTF-8"
ENV LANGUAGE="en_US:en"
ENV LC_ALL="en_US.UTF-8"

WORKDIR /app
RUN chown nobody /app

# Set runtime environment
ENV MIX_ENV="prod"

# Copy release from builder stage
COPY --from=builder --chown=nobody:root /app/_build/prod/rel/fulala ./

USER nobody

CMD ["/app/bin/server"]
