<script lang="ts">
  /**
   * Home Page — Landing page for Fulala restaurant platform
   *
   * Receives props from Phoenix PageController#home:
   *   - greeting: string
   *   - tagline: string
   */
  import AppLayout from "$layouts/AppLayout.svelte";
  import { Accordion, Button } from "bits-ui";

  let { greeting, tagline } = $props<{
    greeting: string;
    tagline: string;
  }>();

  const features = [
    {
      title: "Real-Time Kitchen Display",
      description: "Orders appear instantly on kitchen screens via Phoenix Channels. No page refresh needed — beep alerts when new orders arrive.",
      icon: "🔥",
    },
    {
      title: "Smart Reservations",
      description: "AI-powered table management with real-time availability. Customers book in seconds, staff see the full picture.",
      icon: "📋",
    },
    {
      title: "Owner Analytics",
      description: "Window-function-powered reporting. See revenue, peak hours, and staff performance at a glance.",
      icon: "📈",
    },
    {
      title: "Feature Flags & A/B Testing",
      description: "Roll out new features to specific restaurants before going global. Powered by FunWithFlags.",
      icon: "🚩",
    },
  ] as const;
</script>

<AppLayout>
  <!-- Hero Section -->
  <section class="hero" id="hero-section">
    <div class="hero-badge">
      <span class="badge-dot"></span>
      Built on the Phoenix Golden Stack
    </div>

    <h1 class="hero-title">
      {greeting}
    </h1>

    <p class="hero-tagline">
      {tagline}
    </p>

    <div class="hero-actions">
      <Button.Root class="btn-primary btn-lg" id="cta-get-started">
        Get Started
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </Button.Root>
      <Button.Root class="btn-secondary btn-lg" id="cta-learn-more">
        Learn More
      </Button.Root>
    </div>

    <!-- Tech Stack Pills -->
    <div class="tech-stack">
      {#each ["Phoenix 1.8", "Svelte 5", "Inertia.js", "Ecto", "bits-ui", "XState", "Effect-TS"] as tech}
        <span class="tech-pill">{tech}</span>
      {/each}
    </div>
  </section>

  <!-- Features Section -->
  <section class="features-section" id="features-section">
    <h2 class="section-title">Everything you need</h2>
    <p class="section-subtitle">
      A monolithic powerhouse that handles everything from the database to the interactive UI in one codebase.
    </p>

    <div class="features-grid">
      {#each features as feature}
        <article class="feature-card" id="feature-{feature.title.toLowerCase().replace(/\s+/g, '-')}">
          <span class="feature-icon">{feature.icon}</span>
          <h3 class="feature-title">{feature.title}</h3>
          <p class="feature-description">{feature.description}</p>
        </article>
      {/each}
    </div>
  </section>

  <!-- Architecture Accordion -->
  <section class="architecture-section" id="architecture-section">
    <h2 class="section-title">Architecture</h2>

    <Accordion.Root type="single" class="architecture-accordion">
      <Accordion.Item value="backend">
        <Accordion.Header>
          <Accordion.Trigger>
            <span>Backend: Phoenix (Elixir)</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>
          <p>The engine. Handles database, business logic, and real-time WebSocket channels for kitchen/reservation updates. Ecto provides the gold standard for data integrity.</p>
        </Accordion.Content>
      </Accordion.Item>

      <Accordion.Item value="frontend">
        <Accordion.Header>
          <Accordion.Trigger>
            <span>Frontend: Inertia.js + Svelte 5</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>
          <p>Inertia bridges the gap. You build standard Phoenix controllers, but instead of rendering HTML templates, you render Svelte 5 components with full rune reactivity.</p>
        </Accordion.Content>
      </Accordion.Item>

      <Accordion.Item value="deploy">
        <Accordion.Header>
          <Accordion.Trigger>
            <span>Deployment: Kamal on Hetzner</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>
          <p>Deploy with one command: <code>kamal deploy</code>. Zero-downtime rolling restarts on your own Hetzner metal. No Heroku tax.</p>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
  </section>
</AppLayout>

<style>
  /* ── Hero ── */
  .hero {
    text-align: center;
    padding: var(--space-16) 0 var(--space-12);
    max-width: 48rem;
    margin-inline: auto;
  }

  .hero-badge {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    padding: var(--space-1) var(--space-3);
    font-size: var(--text-xs);
    font-weight: var(--weight-medium);
    color: var(--color-primary);
    background-color: var(--color-primary-subtle);
    border-radius: var(--radius-full);
    margin-bottom: var(--space-6);
  }

  .badge-dot {
    width: 6px;
    height: 6px;
    border-radius: var(--radius-full);
    background-color: var(--color-accent);
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }

  .hero-title {
    font-size: var(--text-5xl);
    font-weight: var(--weight-bold);
    letter-spacing: var(--tracking-tight);
    line-height: 1.1;
    margin-bottom: var(--space-4);
    background: linear-gradient(135deg, var(--color-text) 0%, var(--color-text-secondary) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .hero-tagline {
    font-size: var(--text-xl);
    color: var(--color-text-secondary);
    line-height: var(--leading-relaxed);
    max-width: 36rem;
    margin-inline: auto;
    margin-bottom: var(--space-8);
  }

  .hero-actions {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-3);
    margin-bottom: var(--space-8);
    flex-wrap: wrap;
  }

  :global(.btn-lg) {
    padding: var(--space-3) var(--space-6) !important;
    font-size: var(--text-base) !important;
  }

  .tech-stack {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--space-2);
  }

  .tech-pill {
    padding: var(--space-1) var(--space-3);
    font-size: var(--text-xs);
    font-weight: var(--weight-medium);
    color: var(--color-text-tertiary);
    background-color: var(--color-bg-inset);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-full);
    transition: all var(--duration-fast) var(--ease-out);
  }

  .tech-pill:hover {
    border-color: var(--color-primary);
    color: var(--color-primary);
    background-color: var(--color-primary-subtle);
  }

  /* ── Sections ── */
  .features-section,
  .architecture-section {
    padding: var(--space-12) 0;
  }

  .section-title {
    text-align: center;
    margin-bottom: var(--space-3);
  }

  .section-subtitle {
    text-align: center;
    font-size: var(--text-lg);
    max-width: 36rem;
    margin-inline: auto;
    margin-bottom: var(--space-8);
  }

  /* ── Features Grid ── */
  .features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
    gap: var(--space-5);
  }

  .feature-card {
    padding: var(--space-6);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-xl);
    transition: all var(--duration-normal) var(--ease-out);
  }

  .feature-card:hover {
    border-color: var(--color-border-hover);
    box-shadow: var(--shadow-md);
    transform: translateY(-2px);
  }

  .feature-icon {
    font-size: var(--text-3xl);
    display: block;
    margin-bottom: var(--space-3);
  }

  .feature-title {
    font-size: var(--text-lg);
    margin-bottom: var(--space-2);
  }

  .feature-description {
    font-size: var(--text-sm);
    line-height: var(--leading-relaxed);
  }

  /* ── Architecture Accordion ── */
  .architecture-section :global(.architecture-accordion) {
    max-width: 40rem;
    margin-inline: auto;
  }
</style>
