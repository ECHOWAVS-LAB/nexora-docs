# Permissions and security

Nexora is designed around separate account, device, and capability boundaries. These controls reduce accidental overreach, but they do not make every computer operation risk-free. Review the target and effect of an action before authorizing it.

## Account authentication

The production browser flow uses EWS Accounts with OAuth 2.0 Authorization Code and PKCE. Local username/password authentication bypass is intended for development and is disabled by default when `RELAYBRIDGE_ENV=production`.

## Device enrollment

- Pairing codes are account-scoped, single-use, and expire after five minutes.
- The backend stores a hash of each pairing code.
- Each enrolled computer receives a unique device identity and credential.
- Revoking a device invalidates its credential.

Never share pairing codes or device credentials. Do not place credentials in command-line arguments, shell history, issue reports, or logs.

## Platform credential storage

The installer uses platform-native mechanisms:

- **Windows:** DPAPI for the current user; runtime startup through Windows Task Scheduler.
- **macOS:** Keychain; runtime startup through a per-user LaunchAgent.
- **Linux:** root-owned runtime environment file with restrictive permissions; runtime runs as the signed-in desktop user under systemd.

The runtime should run as the signed-in user, not as root or Administrator.

## Capability-based permissions

The control plane evaluates grants for named capabilities. Grants can be scoped by a directory prefix and can explicitly allow or deny an operation. When multiple matching grants apply, a deny takes precedence.

Pairing currently creates an owner-level wildcard grant for the device. Owners can narrow or supplement grants through the device permission controls. Review and restrict grants to the minimum access required.

## Local filesystem boundaries

The runtime resolves file paths against its configured authorized roots and rejects paths outside those boundaries. Symbolic links are rejected by the path policy. File operations also apply configured size limits.

## Protocol validation

Execution requests use the versioned Computer Execution Protocol (CEP). The runtime validates required fields, protocol version, capability names, arguments, request deadline, and idempotency metadata before execution.

## MCP authorization

MCP uses OAuth-protected access and scopes for read, execute, and approval operations. MCP authorization does not replace Nexora's device ownership, capability grants, task policy, or approval checks.

## Practical safety guidance

- Grant only the capabilities a workflow needs.
- Use narrow directory scopes where possible.
- Inspect commands and destructive operations before approving them.
- Keep the OS account and host patched.
- Use HTTPS/WSS and strong, unique production secrets.
- Keep backups of important data.
- Revoke devices and permissions that are no longer needed.

This page documents controls visible in the source and setup guides. It is not a third-party security audit or a guarantee that all possible risks are eliminated. Report suspected vulnerabilities privately through an official Echo Wavs Lab contact channel.
