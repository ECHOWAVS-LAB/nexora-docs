# Frequently asked questions

## What is Nexora?

Nexora is a cloud-to-local computer interaction platform. It connects remote AI workflows and supported clients to enrolled computers through a control plane and local runtime.

## Does the computer need to be online?

Yes. The runtime must be connected for a task to execute on that computer. Nexora persists task records, but check the actual task status and do not assume all work submitted while a device is offline will automatically execute after reconnection.

## Does Nexora open an inbound port on my computer?

No. The local runtime initiates an outbound authenticated WebSocket connection to the control plane.

## Which operating systems are supported?

The source includes platform installer and adapter workflows for Windows, macOS, and Linux. Published installers and individual capability availability depend on the deployment and release.

## How does pairing work?

Generate a personal pairing code in **Setup & access**, then enter it in Nexora Setup. Codes expire after five minutes and can be redeemed once. Each computer receives its own device credential.

## Where is the device credential stored?

Windows uses DPAPI, macOS uses Keychain, and Linux uses a root-owned runtime environment file with restrictive permissions. See [Permissions and security](/permissions-and-security).

## Can Nexora run multiple terminals?

Yes. The documented persistent terminal implementation supports up to eight concurrent sessions per runtime. Sessions are process-local and end when the runtime shuts down.

## Can I connect an AI client through MCP?

Nexora provides an OAuth-protected MCP gateway with tools for device listing, task submission/status/cancellation, and approval workflows. Access depends on the MCP scopes and the user's Nexora device permissions.

## Is Nexora safe?

Nexora implements device-specific credentials, capability grants, optional directory scoping, request validation, and approval workflows. Users should still review permissions and consequential actions. These controls are not a substitute for security review or backups.

## Where can I use Nexora?

Visit [nexora.echowavs.com](https://nexora.echowavs.com).
