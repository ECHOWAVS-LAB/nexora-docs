# Troubleshooting

## Device does not appear online

1. Confirm the computer is powered on, awake, and connected to the internet.
2. Confirm the Nexora runtime or platform service is running.
3. Check whether the device was revoked in Nexora Control.
4. Review the runtime logs for connection or authentication errors.
5. If the server rejects the device credential with HTTP 401 or 403, enroll the computer again using a fresh pairing code.

## Pairing code is rejected

- Generate a new code from **Setup & access**.
- Redeem it within five minutes.
- Confirm it has not already been used.
- Do not reuse a code intended for a different account or enrollment attempt.

## Device connects but a capability is unavailable

Capabilities are detected at runtime. Check the reported device capabilities and platform requirements. Desktop capture/input may require a logged-in interactive session, optional dependencies, and operating-system permissions.

On macOS, check Accessibility and Screen Recording permissions. On Linux, confirm an X11 or Wayland session and the required desktop backend. On Windows, confirm the runtime is running in the intended interactive user session.

## File operation is denied

- Confirm the target path is inside the folder selected during setup.
- Check the device's capability grants and any directory-prefix restriction.
- Confirm the path is not a symbolic link.
- Check the configured file size limit.

## Terminal command fails

- Read the returned exit code and output.
- Check the command timeout setting.
- Confirm the terminal capability is granted.
- Confirm the requested working directory is within an authorized root.
- Remember that persistent sessions end when the runtime process shuts down.

## MCP client cannot connect

Check the configured MCP endpoint and OAuth discovery metadata. Confirm that the client uses the registered callback and public client configuration, completes the PKCE sign-in flow, and has the required Nexora scopes. Do not paste device credentials or browser session tokens into an MCP client.

## Health checks

- `/health` is a lightweight liveness check.
- `/ready` checks database readiness and returns HTTP 503 if the database is unavailable.
- `/metrics` exposes Prometheus metrics and is unauthenticated; restrict network access to it appropriately.

## Sharing diagnostics safely

When requesting support, include the OS, Nexora version or installer build, the affected device state, and the exact error message. Remove passwords, pairing codes, device credentials, API keys, and other secrets first.
