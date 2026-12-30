# Getting started

The recommended end-user setup is through the Nexora web console and the platform installer shown in **Setup & access**.

[Open Nexora](https://nexora.echowavs.com)

## 1. Sign in

Open Nexora and sign in through the configured account flow. In production, browser identity is delegated to EWS Accounts using OAuth 2.0 Authorization Code with PKCE.

## 2. Generate a pairing code

In Nexora Control, open **Setup & access** and generate a personal pairing code. Pairing codes are single-use and expire after five minutes.

Treat the code as a temporary credential. Do not share it or post it in support messages.

## 3. Install the runtime

Download the installer for the target computer from the setup page:

- Windows 10 / 11: Windows MSI.
- macOS: PKG for Apple silicon or Intel.
- Ubuntu / Debian: DEB package.
- Fedora / RHEL: RPM package, when published for the deployment.

The installer packages do not contain account or device credentials.

## 4. Enroll the computer

Open **Nexora Setup**, enter the pairing code, choose a device name, and select the folder Nexora may access. Complete any operating-system authorization prompts.

During enrollment, the setup application exchanges the pairing code with Nexora, receives a device-specific credential, stores it using the platform's credential mechanism, and registers the background runtime.

## 5. Confirm the connection

Return to the Nexora console and confirm that the computer appears in your device list and reports online. Available capabilities depend on the operating system, logged-in session, optional dependencies, and granted permissions.

## Developer quick start

For local development, the source repository documents this basic two-process setup:

```bash
python3 -m relaybridge.server
# In a second terminal; replace the token and root with your enrolled values.
python3 -m relaybridge.runtime --server http://127.0.0.1:8765 --token DEVICE_TOKEN --root /path/to/allowed/project
```

Open `http://127.0.0.1:8765` for the local development console. Use production configuration and TLS for deployed environments; do not reuse demo credentials.

[Devices and connectivity](/devices-and-connectivity) · [Platform setup](/platforms)
