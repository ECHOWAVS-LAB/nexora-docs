# Core concepts

## Control plane

The control plane is the central Nexora service. It owns user and device records, permission grants, task state, approval requests, audit events, and routing between clients and connected runtimes.

## Local runtime

The runtime is a lightweight process installed on a user's computer. It establishes an outbound WebSocket connection to Nexora, announces the capabilities available on that machine, sends heartbeats, receives execution requests, and returns results.

The runtime is designed to run as the signed-in user, not as root or Administrator.

## Device enrollment

Each computer is enrolled separately using a short-lived, single-use pairing code generated from the signed-in Nexora account. Enrollment creates a device identity and credential for that computer. Revoking a device invalidates its credential.

## Capability

A capability is a named class of operation, such as `filesystem.read`, `filesystem.write`, `terminal.execute`, or `desktop.capture`. A runtime reports which capabilities are actually available on its current operating system and session.

## Permission grant

A grant determines whether a device may perform a capability, optionally within a directory prefix. Grants can allow or deny access; a matching deny takes precedence over an allow.

## Task

A task is a persisted request to perform an operation on a selected device. Task records track execution and result information. Submitting a task does not by itself mean that it has completed.

## Approval

Some operations require a separate approval decision. Nexora exposes approval records and approval actions through the control plane and supported client interfaces.

## MCP gateway

The Model Context Protocol gateway allows compatible AI clients to discover and call a defined set of Nexora tools. MCP access is authenticated separately from local device pairing, and device ownership and capability permissions remain authoritative.

[See the architecture](/overview) · [Permissions and security](/permissions-and-security)
