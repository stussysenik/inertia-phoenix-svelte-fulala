defmodule FulalaWeb.PageControllerTest do
  use FulalaWeb.ConnCase

  test "GET / (Inertia Home page)", %{conn: conn} do
    conn = get(conn, ~p"/")
    response = html_response(conn, 200)
    assert response =~ "data-page="
    assert response =~ "Welcome to Fulala"
  end

  test "GET /dashboard (Inertia Dashboard page)", %{conn: conn} do
    conn = get(conn, ~p"/dashboard")
    response = html_response(conn, 200)
    assert response =~ "data-page="
    assert response =~ "Dashboard"
  end
end
