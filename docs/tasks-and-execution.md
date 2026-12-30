# Tasks and execution

Nexora represents computer operations as persisted tasks routed to a selected enrolled device.

## Task lifecycle in practice

1. Select the intended device.
2. Submit the operation and its arguments.
3. Nexora validates ownership and the requested capability.
4. Permission policy and any required approval are evaluated.
5. If the device is connected and authorized, the control plane sends an execution request to its runtime.
6. The runtime validates the versioned Computer Execution Protocol (CEP) request, performs the operation, and returns a result.
7. Nexora records the outcome for inspection.

A submitted task is not necessarily a completed task. Check its status and result before assuming that a change was made.

## Supported capability families

The current protocol defines these capability names:

- `filesystem.read`
- `filesystem.write`
- `filesystem.delete`
- `terminal.execute`
- `desktop.capture`
- `desktop.input`
- `application.discover`
- `application.launch`
- `process.inspect`
- `process.terminate`
- `system.inspect`
- `system.manage`
- `office.automation`

The runtime reports actual platform capabilities. A capability name in the protocol does not mean every operation is available on every device.

## Persistent terminal sessions

Persistent terminals use the `terminal.execute` capability and require the corresponding device permission.

The documented session operations are:

- `create_session`: start a session with a required working directory and optional shell.
- `send_input`: send input to an existing session.
- `read_output`: read buffered output, with optional wait and character limits.
- `list_sessions`: list sessions owned by the connected runtime.
- `close_session`: terminate a session.

Each runtime supports up to eight concurrent sessions. Sessions are process-local and end when the runtime shuts down. Linux supports Bash and POSIX sh; Windows supports PowerShell and cmd.

## Cancellation and failure

Tasks can be inspected and cancellation can be requested through the API. A cancellation request is not proof that an already-running external operation was rolled back. Inspect the final task status and verify important changes on the target device.

## Cross-device file transfer

The agent implementation includes chunked device-to-device file transfer. It checks source and destination permissions, verifies chunk checksums, calculates a final SHA-256 digest, and reports whether the destination verification succeeded. The current transfer implementation has a 256 MiB limit and refuses overwrites.

[Connecting AI clients](/api-reference)
