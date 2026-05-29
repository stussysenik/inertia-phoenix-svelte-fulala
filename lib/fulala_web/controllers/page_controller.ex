defmodule FulalaWeb.PageController do
  use FulalaWeb, :controller

  def home(conn, _params) do
    conn
    |> assign_prop(:greeting, "Welcome to Fulala")
    |> assign_prop(:tagline, "The fastest restaurant experience platform")
    |> render_inertia("Home")
  end

  def dashboard(conn, _params) do
    conn
    |> assign_prop(:stats, %{
      total_orders: 0,
      active_reservations: 0,
      revenue_today: 0
    })
    |> render_inertia("Dashboard")
  end
end
