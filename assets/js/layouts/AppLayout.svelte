<script lang="ts">
  /**
   * AppLayout — Shared application shell
   *
   * Wraps all pages with consistent navigation, sidebar, and footer.
   * Uses bits-ui NavigationMenu and DropdownMenu for accessible nav.
   */
  import { Tooltip } from "bits-ui";
  import { uiStore } from "$lib/stores/ui.svelte";

  let { children } = $props<{ children: any }>();

  const navLinks = [
    { label: "Home", href: "/", icon: "🏠" },
    { label: "Dashboard", href: "/dashboard", icon: "📊" },
  ] as const;
</script>

<div class="app-layout" class:sidebar-collapsed={!uiStore.sidebarOpen}>
  <!-- Top Navigation Bar -->
  <header class="app-header">
    <div class="header-left">
      <button
        class="sidebar-toggle"
        onclick={() => uiStore.toggleSidebar()}
        aria-label="Toggle sidebar"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
      </button>
      <a href="/" class="app-logo">
        <span class="logo-mark">F</span>
        <span class="logo-text">Fulala</span>
      </a>
    </div>

    <nav class="header-nav" aria-label="Main navigation">
      {#each navLinks as link}
        <a href={link.href} class="nav-link">
          <span class="nav-icon">{link.icon}</span>
          <span class="nav-label">{link.label}</span>
        </a>
      {/each}
    </nav>

    <div class="header-right">
      <Tooltip.Provider>
        <Tooltip.Root>
          <Tooltip.Trigger class="avatar-button">
            <span class="avatar-initials">U</span>
          </Tooltip.Trigger>
          <Tooltip.Content>
            User profile
          </Tooltip.Content>
        </Tooltip.Root>
      </Tooltip.Provider>
    </div>
  </header>

  <!-- Main Content Area -->
  <main class="app-main">
    <div class="content-wrapper">
      {@render children()}
    </div>
  </main>

  <!-- Footer -->
  <footer class="app-footer">
    <p>© 2026 Fulala — Restaurant Platform</p>
  </footer>
</div>

<style>
  .app-layout {
    display: grid;
    grid-template-rows: auto 1fr auto;
    min-height: 100dvh;
  }

  /* ── Header ── */
  .app-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-4);
    padding: var(--space-3) var(--space-5);
    background-color: var(--color-surface);
    border-bottom: 1px solid var(--color-border);
    position: sticky;
    top: 0;
    z-index: var(--z-sticky);
    backdrop-filter: blur(12px);
    background-color: oklch(100% 0 0 / 0.85);
  }

  @media (prefers-color-scheme: dark) {
    .app-header {
      background-color: oklch(20% 0.012 260 / 0.85);
    }
  }

  .header-left {
    display: flex;
    align-items: center;
    gap: var(--space-3);
  }

  .sidebar-toggle {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 2rem;
    height: 2rem;
    border: none;
    border-radius: var(--radius-md);
    background: none;
    color: var(--color-text-secondary);
    cursor: pointer;
    transition: all var(--duration-fast) var(--ease-out);
  }

  .sidebar-toggle:hover {
    background-color: var(--color-surface-hover);
    color: var(--color-text);
  }

  .app-logo {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    text-decoration: none;
    color: var(--color-text);
  }

  .logo-mark {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 2rem;
    height: 2rem;
    border-radius: var(--radius-lg);
    background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
    color: white;
    font-weight: var(--weight-bold);
    font-size: var(--text-sm);
  }

  .logo-text {
    font-weight: var(--weight-semibold);
    font-size: var(--text-lg);
    letter-spacing: var(--tracking-tight);
  }

  /* ── Navigation ── */
  .header-nav {
    display: flex;
    align-items: center;
    gap: var(--space-1);
  }

  .nav-link {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    padding: var(--space-2) var(--space-3);
    font-size: var(--text-sm);
    font-weight: var(--weight-medium);
    color: var(--color-text-secondary);
    border-radius: var(--radius-md);
    text-decoration: none;
    transition: all var(--duration-fast) var(--ease-out);
  }

  .nav-link:hover {
    background-color: var(--color-surface-hover);
    color: var(--color-text);
  }

  .nav-icon {
    font-size: var(--text-base);
  }

  /* ── Header Right ── */
  .header-right {
    display: flex;
    align-items: center;
    gap: var(--space-2);
  }

  :global(.avatar-button) {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 2rem;
    height: 2rem;
    border-radius: var(--radius-full);
    border: 2px solid var(--color-border);
    background-color: var(--color-primary-subtle);
    color: var(--color-primary);
    font-weight: var(--weight-semibold);
    font-size: var(--text-xs);
    cursor: pointer;
    transition: all var(--duration-fast) var(--ease-out);
  }

  :global(.avatar-button:hover) {
    border-color: var(--color-primary);
    transform: scale(1.05);
  }

  /* ── Main Content ── */
  .app-main {
    flex: 1;
  }

  .content-wrapper {
    width: 100%;
    max-width: 80rem;
    margin-inline: auto;
    padding: var(--space-6) var(--space-5);
  }

  /* ── Footer ── */
  .app-footer {
    padding: var(--space-4) var(--space-5);
    text-align: center;
    border-top: 1px solid var(--color-border);
  }

  .app-footer p {
    font-size: var(--text-xs);
    color: var(--color-text-tertiary);
  }
</style>
