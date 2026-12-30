# Overview

Nexora is a cloud-to-local computer interaction platform from Echo Wavs Lab. It connects remote AI workflows and clients to computers enrolled by their owners, so supported operations can execute in the local device environment.

Nexora is built around a control plane, a local runtime, a durable task system, capability-based authorization, and an MCP gateway.

## What Nexora includes

- **Control plane:** manages user identity, device records, permissions, tasks, approvals, and audit events.
- **Local runtime:** connects to the control plane over an outbound authenticated WebSocket connection and performs supported operations on the enrolled computer.
- **Browser console:** lets users manage devices, permissions, tasks, and approvals.
- **Task system:** records work and routes execution requests to the selected connected device.
- **MCP gateway:** exposes selected Nexora operations to compatible AI clients through Model Context Protocol.
- **Platform installers:** setup packages are provided for Windows, macOS, and supported Linux distributions.

## How a task reaches a computer

1. A user or authorized AI client submits a task to the Nexora control plane.
2. Nexora checks device ownership, capability grants, and any required approval.
3. The control plane routes an execution request to the connected local runtime.
4. The runtime validates the request and runs the supported operation within its configured local boundaries.
5. The result is returned to Nexora and associated with the task.

The local runtime initiates the network connection. It does not need an inbound port opened on the user's computer.

## Documentation scope

This guide describes the implementation represented by the current Nexora source repository. Installer availability, desktop capabilities, and deployment configuration can vary by release and environment. Always use the current product UI and release artifacts for the final setup steps.

[Get started](/getting-started) · [Architecture concepts](/core-concepts) · [API reference](/api-reference)
