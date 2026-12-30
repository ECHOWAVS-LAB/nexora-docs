# Platform support

Nexora has platform adapters and installer workflows for Windows, macOS, and Linux. Exact installer downloads are configured by the deployment and are shown in **Setup & access** when available.

## Windows 10 / 11

The Windows installer is an MSI package. Nexora Setup enrolls the computer using a pairing code, protects the device credential with Windows DPAPI for the current user, and registers the runtime with Windows Task Scheduler.

The runtime requires an interactive logged-in session for interactive desktop operations. Windows terminal sessions support PowerShell and cmd.

## macOS

The macOS installer is a PKG package with separate builds for Apple silicon and Intel. Nexora Setup stores the device credential in macOS Keychain and registers a per-user LaunchAgent.

Desktop control may require macOS Accessibility and Screen Recording permissions. Terminal sessions use the shell available to the runtime environment.

## Linux

The installer workflow documents DEB packages for Ubuntu/Debian and RPM packages for Fedora/RHEL. The runtime is managed through systemd and runs as the signed-in desktop user.

Filesystem, process, system, and argument-based command operations can work without a graphical session. Desktop capture and input require an interactive X11 or Wayland session and their optional dependencies/OS permissions.

## Capability availability

The runtime reports its actual capabilities. Desktop features may be unavailable when no interactive session is present or when optional dependencies and operating-system permissions are missing. Unsupported features are reported as unavailable rather than simulated.

## Installer availability

Not every package URL is necessarily configured for every deployment. Use the current **Setup & access** page to see which installers are published for your Nexora environment.
