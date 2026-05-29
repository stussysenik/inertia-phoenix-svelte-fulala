<script lang="ts">
  /**
   * Dashboard Page — Owner view with stats overview
   *
   * Receives props from Phoenix PageController#dashboard:
   *   - stats: { totalOrders, activeReservations, revenueToday }
   */
  import AppLayout from "$layouts/AppLayout.svelte";
  import { Tabs, Button } from "bits-ui";

  let { stats } = $props<{
    stats: {
      totalOrders: number;
      activeReservations: number;
      revenueToday: number;
    };
  }>();

  const statCards = $derived([
    {
      label: "Total Orders",
      value: stats.totalOrders,
      icon: "🛒",
      trend: "+12%",
    },
    {
      label: "Active Reservations",
      value: stats.activeReservations,
      icon: "📅",
      trend: "+5%",
    },
    {
      label: "Revenue Today",
      value: `$${stats.revenueToday.toLocaleString()}`,
      icon: "💰",
      trend: "+8%",
    },
  ]);
</script>

<AppLayout>
  <div class="dashboard">
    <header class="dashboard-header">
      <div>
        <h1>Dashboard</h1>
        <p class="dashboard-subtitle">Welcome back. Here's your restaurant overview.</p>
      </div>
      <Button.Root class="btn-primary" id="btn-new-order">
        + New Order
      </Button.Root>
    </header>

    <!-- Stats Grid -->
    <div class="stats-grid" id="stats-overview">
      {#each statCards as card}
        <article class="stat-card">
          <div class="stat-header">
            <span class="stat-icon">{card.icon}</span>
            <span class="stat-trend">{card.trend}</span>
          </div>
          <p class="stat-value">{card.value}</p>
          <p class="stat-label">{card.label}</p>
        </article>
      {/each}
    </div>

    <!-- Tabbed Content -->
    <Tabs.Root value="orders" class="dashboard-tabs">
      <Tabs.List>
        <Tabs.Trigger value="orders">Recent Orders</Tabs.Trigger>
        <Tabs.Trigger value="reservations">Reservations</Tabs.Trigger>
        <Tabs.Trigger value="kitchen">Kitchen Queue</Tabs.Trigger>
      </Tabs.List>

      <Tabs.Content value="orders">
        <div class="empty-state">
          <span class="empty-icon">🍽️</span>
          <h3>No orders yet</h3>
          <p>Orders will appear here once customers start placing them.</p>
        </div>
      </Tabs.Content>

      <Tabs.Content value="reservations">
        <div class="empty-state">
          <span class="empty-icon">📋</span>
          <h3>No reservations</h3>
          <p>Upcoming reservations will be listed here.</p>
        </div>
      </Tabs.Content>

      <Tabs.Content value="kitchen">
        <div class="empty-state">
          <span class="empty-icon">👨‍🍳</span>
          <h3>Kitchen is clear</h3>
          <p>Active orders for the kitchen will appear here in real-time.</p>
        </div>
      </Tabs.Content>
    </Tabs.Root>
  </div>
</AppLayout>

<style>
  .dashboard {
    display: flex;
    flex-direction: column;
    gap: var(--space-6);
  }

  .dashboard-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--space-4);
    flex-wrap: wrap;
  }

  .dashboard-header h1 {
    margin-bottom: var(--space-1);
  }

  .dashboard-subtitle {
    font-size: var(--text-sm);
  }

  /* ── Stats Grid ── */
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
    gap: var(--space-4);
  }

  .stat-card {
    padding: var(--space-5);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-xl);
    transition: all var(--duration-normal) var(--ease-out);
  }

  .stat-card:hover {
    border-color: var(--color-border-hover);
    box-shadow: var(--shadow-sm);
  }

  .stat-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: var(--space-3);
  }

  .stat-icon {
    font-size: var(--text-2xl);
  }

  .stat-trend {
    font-size: var(--text-xs);
    font-weight: var(--weight-semibold);
    color: var(--color-success);
    background-color: oklch(95% 0.04 155);
    padding: var(--space-1) var(--space-2);
    border-radius: var(--radius-full);
  }

  @media (prefers-color-scheme: dark) {
    .stat-trend {
      background-color: oklch(25% 0.06 155);
    }
  }

  .stat-value {
    font-size: var(--text-3xl);
    font-weight: var(--weight-bold);
    color: var(--color-text);
    line-height: 1;
    margin-bottom: var(--space-1);
  }

  .stat-label {
    font-size: var(--text-sm);
    color: var(--color-text-tertiary);
  }

  /* ── Tabs ── */
  :global(.dashboard-tabs) {
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-xl);
    padding: var(--space-5);
  }

  /* ── Empty State ── */
  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: var(--space-10) var(--space-4);
    text-align: center;
  }

  .empty-icon {
    font-size: 3rem;
    margin-bottom: var(--space-4);
  }

  .empty-state h3 {
    font-size: var(--text-lg);
    margin-bottom: var(--space-2);
  }

  .empty-state p {
    font-size: var(--text-sm);
    max-width: 24rem;
  }
</style>
