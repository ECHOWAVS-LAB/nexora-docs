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

[Devices and connectivity](/devices-and-connectivity) · [Platform setup](/platforms)
