defmodule Fulala.Application do
  # See https://hexdocs.pm/elixir/Application.html
  # for more information on OTP Applications
  @moduledoc false

  use Application

  @impl true
  def start(_type, _args) do
    # Initialize OpenTelemetry telemetry event handlers
    :ok = OpentelemetryPhoenix.setup(adapter: :bandit)
    :ok = OpentelemetryEcto.setup([:fulala, :repo])

    children = [
      FulalaWeb.Telemetry,
      Fulala.Repo,
      {DNSCluster, query: Application.get_env(:fulala, :dns_cluster_query) || :ignore},
      {Phoenix.PubSub, name: Fulala.PubSub},
      # Start a worker by calling: Fulala.Worker.start_link(arg)
      # {Fulala.Worker, arg},
      # Start to serve requests, typically the last entry
      FulalaWeb.Endpoint
    ]

    # See https://hexdocs.pm/elixir/Supervisor.html
    # for other strategies and supported options
    opts = [strategy: :one_for_one, name: Fulala.Supervisor]
    Supervisor.start_link(children, opts)
  end

  # Tell Phoenix to update the endpoint configuration
  # whenever the application is updated.
  @impl true
  def config_change(changed, _new, removed) do
    FulalaWeb.Endpoint.config_change(changed, removed)
    :ok
  end
end
