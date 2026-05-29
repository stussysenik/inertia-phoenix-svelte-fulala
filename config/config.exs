# This file is responsible for configuring your application
# and its dependencies with the aid of the Config module.
#
# This configuration file is loaded before any dependency and
# is restricted to this project.

# General application configuration
import Config

config :fulala,
  ecto_repos: [Fulala.Repo],
  generators: [timestamp_type: :utc_datetime]

# Configure the endpoint
config :fulala, FulalaWeb.Endpoint,
  url: [host: "localhost"],
  adapter: Bandit.PhoenixAdapter,
  render_errors: [
    formats: [html: FulalaWeb.ErrorHTML, json: FulalaWeb.ErrorJSON],
    layout: false
  ],
  pubsub_server: Fulala.PubSub,
  live_view: [signing_salt: "LO79+luS"]

# Configure the mailer
#
# By default it uses the "Local" adapter which stores the emails
# locally. You can see the emails in your browser, at "/dev/mailbox".
#
# For production it's recommended to configure a different adapter
# at the `config/runtime.exs`.
config :fulala, Fulala.Mailer, adapter: Swoosh.Adapters.Local

# Configure Inertia.js adapter
config :inertia,
  endpoint: FulalaWeb.Endpoint,
  static_paths: ["/assets/js/app.js"],
  camelize_props: true,
  ssr: false,
  raise_on_ssr_failure: config_env() != :prod

# Configure Elixir's Logger
config :logger, :default_formatter,
  format: "$time $metadata[$level] $message\n",
  metadata: [:request_id]

# Configure OpenTelemetry service name
config :opentelemetry,
  resource: [
    {"service.name", "fulala"},
    {"service.namespace", "restaurant-platform"}
  ]

# Configure FunWithFlags to use Ecto and Phoenix.PubSub (no Redis required)
config :fun_with_flags, :persistence,
  adapter: FunWithFlags.Store.Persistent.Ecto,
  repo: Fulala.Repo

config :fun_with_flags, :cache_bust_notifications,
  enabled: true,
  adapter: FunWithFlags.Notifications.PhoenixPubSub,
  client: Fulala.PubSub

# Use Jason for JSON parsing in Phoenix
config :phoenix, :json_library, Jason

# Import environment specific config. This must remain at the bottom
# of this file so it overrides the configuration defined above.
import_config "#{config_env()}.exs"
