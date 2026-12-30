# API reference

This page summarizes the API surface documented in the Nexora implementation. The deployed API may be mounted behind a reverse proxy or a path prefix; use the deployment's configured base URL.

## Authentication

The production browser client uses EWS Accounts OAuth 2.0 Authorization Code with PKCE. The local development API also supports username/password registration and login when development authentication bypass is enabled. Production disables those local auth endpoints by default.

- `GET /api/auth/config` — public OAuth configuration for the browser.
- `POST /api/auth/exchange` — exchanges an authorization code and PKCE verifier for a Nexora session.
- `POST /api/register` — local development registration.
- `POST /api/login` — local development login.

Authenticated REST requests use a bearer token in the `Authorization` header.

## Devices

- `GET /api/devices` — list the current user's devices.
- `POST /api/devices/pair` — pair/enroll a device.
- `POST /api/devices/{id}/revoke` — revoke a device credential.
- `GET /api/devices/{id}/permissions` — list device permission grants.
- `POST /api/devices/{id}/permissions` — create or update a device permission grant.
- `POST /api/permissions/{grant_id}/revoke` — revoke a permission grant.

## Tasks and approvals

- `GET /api/tasks` — list tasks.
- `GET /api/tasks/{id}` — inspect a task.
- `POST /api/tasks` — submit a task.
- `POST /api/tasks/{id}/cancel` — request task cancellation.
- `GET /api/approvals` — list approval requests.
- `POST /api/approvals/{id}` — decide an approval.

## Other endpoints

- `GET /api/audit` — retrieve audit events for the authenticated user.
- `GET /health` — liveness check.
- `GET /ready` — database readiness check.
- `GET /metrics` — Prometheus metrics.
- `GET /openapi.json` — OpenAPI schema.

The health, readiness, and metrics endpoints are unauthenticated in the current implementation. Restrict access at the network or reverse-proxy layer as appropriate.

## MCP

The MCP gateway supports JSON-RPC methods `initialize`, `tools/list`, and `tools/call` over Streamable HTTP. Tool names documented by the implementation include `list_devices`, `list_directory`, `read_file`, `write_file`, `run_command`, `submit_computer_task`, `get_task_status`, and `cancel_computer_task`.

The OAuth-protected MCP integration additionally documents approval tools such as `list_pending_approvals` and `decide_approval`. Available tools depend on the configured gateway and client scopes.

## Persistent terminal operations

Persistent terminal sessions use the `terminal.execute` capability. Operations are `create_session`, `send_input`, `read_output`, `list_sessions`, and `close_session`. A session is scoped to the connected runtime and ends when that runtime shuts down.

## Request details

See the source repository's `API.md`, `MCP_INTEGRATION.md`, and generated `/openapi.json` for the most current request/response schemas and integration configuration.

[Source repository](https://github.com/ECHOWAVS-LAB/nexora)
