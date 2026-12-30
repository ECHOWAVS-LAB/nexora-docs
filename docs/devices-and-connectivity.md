# Devices and connectivity

## How a device connects

The Nexora local runtime initiates an authenticated outbound WebSocket connection to the control plane. It sends a capability report when it connects and periodic heartbeats while the connection is active. The computer does not need an inbound port opened for the runtime connection.

The runtime reconnects after network interruptions using an increasing retry delay. In production, configure the runtime to connect over TLS using a `wss://` URL.

## Pairing and device credentials

1. Generate a personal pairing code from **Setup & access** in Nexora Control.
2. Redeem the code once in Nexora Setup.
3. The enrollment flow creates a device record and device-specific credential.
4. The runtime uses that credential to authenticate its WebSocket connection.

Pairing codes expire after five minutes and can be redeemed once. Each enrolled computer has its own identity and credential. Revoking a device in Nexora Control invalidates its credential.

## Online status

The console reports device online state and last-seen information. A device being registered does not mean it is currently connected. Capabilities are reported by the runtime and can differ according to the current OS session and installed dependencies.

## If a device appears offline

- Confirm that the computer is powered on and not suspended.
- Check its network connection.
- Confirm the Nexora runtime or platform service is running.
- Check whether the device credential has been revoked or rejected.
- If authentication is rejected, use Nexora Setup to enroll the computer again with a fresh pairing code.
- Review runtime and service logs, removing credentials and other secrets before sharing them.

## Multiple devices

Devices are registered separately under their owner's account. Confirm the target device before submitting work. Device selection does not grant permission by itself; the relevant capability grant must also permit the requested operation.

## Offline devices

A local runtime must be connected for a task to execute on that computer. Nexora stores task records, but users should check the task's actual status rather than assume that a device which was offline will automatically execute every pending request when it reconnects.
