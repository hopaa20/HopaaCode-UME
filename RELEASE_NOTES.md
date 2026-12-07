# HopaaCode UME 0.1.0 — Release Notes

**Universal Model Engine**

**ONE ENGINE. EVERY MODEL. UNLIMITED POSSIBILITIES.**
_Your AI. Your Hardware. Your Control._

- **Version:** 0.1.0
- **Release date:** 2026-12-07
- **Platform:** Windows 10 (1809+) and Windows 11, x64
- **Owner:** HopaaCode — <https://www.facebook.com/share/1AH7px8mXe/>

This is the first packaged Windows release of HopaaCode UME: a genuine, installable
desktop application that runs GGUF models locally, with a native Win32 + WebView2 window, a
native engine and an authenticated local API.

## Highlights

- **A real Windows application.** `ume_shell.exe` opens a native window, starts its own
  engine on a free loopback port and hosts the interface in WebView2. No browser tab is opened,
  and closing the window stops the engine.
- **Real local inference.** Load a GGUF and generate through llama.cpp, with streamed output,
  measured time-to-first-token and tokens/second.
- **Optional GPU acceleration.** A separate GPU Pack installer adds llama.cpp CUDA 12.4 and
  Vulkan backends. The base install stays CPU-only and remains fully usable without it.
- **Professional installer.** Per-user NSIS installer: welcome, license, directory choice,
  desktop and Start Menu shortcuts, finish/launch, and a complete uninstaller that preserves
  your data.
- **Portable edition.** A self-contained ZIP that keeps all settings and models in a `data\`
  folder beside the executable and writes nothing to `%LOCALAPPDATA%` or the registry.
- **Self-contained runtime.** The Visual C++ 2015-2022 runtime is bundled app-locally, so no
  separate runtime installation is required.
- **Cloud providers.** Real OpenAI-compatible and Anthropic adapters with streaming,
  DPAPI-stored keys, connection tests, model discovery (fetch the provider's model list and
  pick a default) and provider management in the app.
- **Chat with local or cloud models.** The chat toolbar selects the model source: the local
  engine or any configured provider. Choosing a provider loads its live model list, and every
  request is routed explicitly. Local and Offline modes still block cloud requests, and a
  privacy-flagged request never leaves the machine.
- **Agents and orchestration.** A bounded tool-use agent workspace and planner → worker →
  critic pipelines across local and cloud models, with persisted run history.
- **Plugins.** Out-of-process JSON-lines plugins with scan, enable/disable, an invoke tester
  and a hard timeout; a sample plugin ships with the app.
- **Verified updates.** Manifest check and SHA-256 verified download. The app never executes
  the downloaded installer.
- **Honest status.** DirectML is not implemented and is labelled as such. A GPU backend is
  reported as experimental until a GPU run has actually succeeded on the machine. Cloud
  adapters are verified against a local mock, not claimed as live-tested.

## Downloads

| File | Description | Size |
| --- | --- | --- |
| `HopaaCode_UME_Setup_x64.exe` | Windows installer (per-user) | ~12 MB |
| `HopaaCode_UME_GPU_Setup_x64.exe` | Optional GPU Pack (CUDA + Vulkan) | depends on build |
| `HopaaCode_UME_Portable_x64.zip` | Portable edition | ~24 MB |
| `HopaaCode_UME_Source.zip` | Buildable source (no models) | ~3.2 MB |
| `HopaaCode_UME_SHA256SUMS.txt` | SHA-256 digests | — |
| `HopaaCode_UME_Release_Notes.pdf` | These notes (PDF) | — |

## Installation

1. Run `HopaaCode_UME_Setup_x64.exe`.
2. Accept the license, choose a directory (spaces supported), optionally add a desktop shortcut.
3. Finish and launch. The desktop app starts its engine and shows the interface in its window.

No administrator rights are required. Data is stored in `%LOCALAPPDATA%\HopaaCode\UME` and is
kept on upgrade and uninstall (silent uninstall always keeps it).

### Optional GPU Pack

Install the base application first, then run `HopaaCode_UME_GPU_Setup_x64.exe`. It adds
`ggml-cuda.dll`, `ggml-vulkan.dll` and the CUDA runtime DLLs to the existing installation and
registers its own uninstaller. Removing the pack restores the CPU-only setup and leaves models
and settings untouched. A current graphics driver is required; no CUDA toolkit is needed.

## Portable use

1. Extract `HopaaCode_UME_Portable_x64.zip` anywhere writable.
2. Run `ume_shell.exe` or double-click `Start HopaaCode UME.cmd`.
3. All state is written to `data\` next to the executable. Delete the folder to uninstall.

## First steps

1. Open **Model Library** and use **Browse...** or **Scan folder...** native pickers to add a
   `.gguf` model.
2. Open **AI Chat** and generate.
3. Optionally open **Provider Manager** to add a cloud provider, **Agent Workspace** or
   **Multi-Model Workspace** to run a tool loop or pipeline, and **Plugin Manager** to scan the
   bundled sample plugin.
4. Review **Hardware Monitor** (detected vs verified) and **Performance Center** (measured
   benchmarks).

## Verified on the reference machine

Reference: Intel Core i7-11850H (8C/16T), 15.2 GB RAM, NVIDIA RTX A3000 Laptop 6 GB,
Windows 11 x64.

- Native test suite: **318 checks, 0 failures** (cloud, agents, orchestration, plugins and
  updates tested against loopback mocks).
- Desktop shell: window "HopaaCode UME" opened, engine child listened on 127.0.0.1:8737, the
  built UI rendered, and the engine exited with the window.
- SmolLM2-135M-Instruct Q4_K_M on CPU: **112.68 tok/s**, TTFT **63 ms** (packaged portable
  build; development build measured 136.8 tok/s).
- Same model with the GPU Pack: CUDA offloaded 31/31 layers, **425.04 tok/s**, TTFT **133 ms**;
  Vulkan offloaded 31/31 layers, **280.75 tok/s**, TTFT **4.01 s** (first-run pipeline setup).
- Streaming chat: 11 SSE deltas at **123.4 tok/s**, TTFT **25.4 ms**.
- Cloud chat from the desktop UI: a configured OpenAI-compatible provider (loopback mock)
  was selected in Chat, its model list was fetched live, and a message streamed back through
  the provider adapter with usage accounting; Local mode refused the same request.
- Installer: silent install, install-over-existing, path with spaces, uninstall and reinstall
  all passed; installed app served `/api/health` -> HTTP 200.
- Portable: extracted to a temp folder, served HTTP 200, created `data\`, and left
  `%LOCALAPPDATA%` unchanged.

## System requirements

- Windows 10 version 1809 or later, or Windows 11, 64-bit.
- x86-64 CPU with SSE4.2 (AVX2 recommended).
- 8 GB RAM minimum, 16 GB recommended.
- Microsoft Edge WebView2 Runtime for the desktop window (present on Windows 11 and most
  Windows 10 systems).
- ~150 MB disk for the app, plus ~1.4 GB for the optional GPU Pack and space for model files.
- No administrator rights and no separate runtime installation required.

## Known limitations

- GPU acceleration is a separate optional pack; the base installer is CPU-only.
- Vulkan was verified on the reference NVIDIA GPU; AMD and Intel Vulkan devices are untested.
- DirectML is not implemented.
- Cloud adapters are verified against a local mock; no live paid provider call was made. Kinds
  without an adapter are rejected rather than simulated.
- Agents expose no shell/network/write tool and have no approval gate; the step budget bounds
  every run.
- Plugins are process-isolated with a timeout, not OS-sandboxed, and are not signature-verified.
- Updates are checked and downloaded with SHA-256 verification but are never installed
  automatically.
- No TLS; LAN exposure is opt-in and sends the bearer token unencrypted.
- One active model at a time; concurrent generation returns `busy`.
- The installers are unsigned; verify SHA-256 digests before running.
- Clean-VM install validation was not performed; testing used isolated temp directories.

## Integrity

Verify downloads before use, for example:

```powershell
Get-FileHash .\HopaaCode_UME_Setup_x64.exe -Algorithm SHA256
```

Compare against `HopaaCode_UME_SHA256SUMS.txt`. A mismatch means the file is not the released
artifact.

## License and ownership

Proprietary. Copyright © 2026 HopaaCode. All rights reserved. See `LICENSE`,
`PROPRIETARY_LICENSE.txt` and `THIRD_PARTY_NOTICES.txt`. Third-party components remain under
their own licenses.

## Contact

<https://www.facebook.com/share/1AH7px8mXe/>
