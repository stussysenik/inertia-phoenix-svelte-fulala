defmodule Fulala.Repo do
  use Ecto.Repo,
    otp_app: :fulala,
    adapter: Ecto.Adapters.Postgres
end
