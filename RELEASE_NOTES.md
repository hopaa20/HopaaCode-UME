# HopaaCode UME 0.4.0 — Release Notes

**Universal Model Engine**

**ONE ENGINE. EVERY MODEL. UNLIMITED POSSIBILITIES.**
_Your AI. Your Hardware. Your Control._

- **Version:** 0.4.0
- **Release date:** 2026-12-09
- **Platform:** Windows 10 (1809+) and Windows 11, x64
- **Owner:** HopaaCode — <https://www.facebook.com/share/1AH7px8mXe/>

HopaaCode UME 0.4.0 connects the built-in reverse-engineering workbench and the agent to the
real toolchains already installed on this PC: Ghidra, the APK toolchain (apktool, aapt,
apksigner, APKEditor, Egyca) and ILSpy. It also makes long settings pages usable with a sticky
header and visible scroll controls.

## What is new in 0.4.0

- **Toolchain detection.** The engine scans the configured folder, `tools\` next to the app,
  `D:\Hopaa\tools` and known locations (`C:\Tools\Ghidra_*`, `D:\PROG\_re`, `D:\PROG\_tools`),
  and reports status, requirements (Java), commands and notes.
- **Launch from the UI.** The Reverse Engineering Workbench has a toolchain card with Test,
  Open folder and Set folder. The test button really runs `java -version`, `apktool --version`
  and `ilspycmd --version`.
- **Agent access.** Two new tools, `list_toolchains` and `run_toolchain`, let the agent decode an
  APK, decompile a .NET assembly or run Ghidra headless, subject to the shell policy and the
  normal approval flow.
- **Sticky layout.** Page headers and Save actions stay visible while scrolling; Settings,
  Providers and GodMode are no longer cut off below the fold.
- **Scroll controls.** Floating ▲/▼ buttons appear on any page that scrolls.
- **GodMode racers.** The racer picker is a responsive multi-column list instead of a 160 px
  inner scroll box.
- **Optional bundled tools.** `scripts\build-release.ps1 -WithToolchains` stages Ghidra, the APK
  toolchain and ILSpy into `tools\`; the uninstaller removes that folder.

## Verified

- Native suite: **507 checks, 0 failures**.
- On this machine Ghidra 12.1.4, apktool 2.9.3 and ilspycmd 11.2.0 all reported `ready` and
  passed their live test endpoints with Java 21.

## What is new in 0.3.1

- **Error details in Agent activity.** A failed step now prints the provider or engine message
  under the step title, so a quota, rate-limit or empty-reply error is readable in the chat.
- **Actionable empty-reply message.** "The provider returned no text; the model may be
  rate-limited, out of credits, or sent an empty reply. Try another model."
- **Keyless providers work everywhere.** Provider routing, the provider test button and the
  normal chat route now accept `auth: "none"`, matching agent chat (Ollama, LM Studio, vLLM
  and auth-disabled backends).
- No behaviour change when a run succeeds.

## What is new in 0.3.0

### Agent chat in the main window

- **The chat is the agent.** Messages go to `/api/agent/chat`, which streams `start`, `run`,
  `step`, `approval` and `done` events over SSE while the model calls real tools.
- **A default agent exists on first launch.** `agent_ume` is created automatically with 22
  tools, full filesystem access, the shell allow-list and a 16-step budget, so the chat works
  with zero setup.
- **Live activity.** Every tool call, its arguments, result and risk level appear inline as it
  happens, followed by the final answer.
- **Approvals inside the chat.** When a tool needs permission the run pauses and an approval
  card offers allow once, allow for this run, always allow, or deny. The decision is enforced
  server-side; a denial is returned to the model as a blocked result.
- **Ask / Auto mode** switch in the chat header, plus a per-run step budget.
- **Conversations are persisted** with their steps, so a finished run can be reopened.

### GodMode filter for any model

The layout is the one requested:

```
You → Agent (tools + memory + instructions)
        → G0DM0D3-style engine: send the turn to several models in parallel
        → judge / scorer picks the best answer
     ← best answer returns to the Agent
```

- **Built-in race filter.** The selected chat model always participates; any number of
  enabled providers and local models can be added as racers. Answers are collected in
  parallel (1–8 at a time), then a judge model — or a deterministic scorer when none is set —
  picks the winner.
- **Tool calls are protected.** If any racer returns the tool-call JSON, that reply wins over
  prose so the agent loop keeps working. This is on by default and can be turned off.
- **Enable/disable switch.** GodMode is off until you turn it on in **Provider Manager**, and
  it can be switched off again at any time without touching providers.
- **Self-hosted backend support.** A new `godmode` provider kind speaks the OpenAI-compatible
  G0DM0D3 API (`/v1/chat/completions`, virtual models such as `ultraplinian/fast` and
  `consortium/fast`). The base URL is normalised automatically and the backend's own key and
  an optional OpenRouter key are stored separately with DPAPI.
- **Keyless providers work.** Ollama, LM Studio, vLLM and any provider configured with
  `auth: "none"` can now be used for chat and as GodMode racers — no dummy key required.

### Installer and startup

- **One All-in-One installer.** The CPU, CUDA 12.4 and Vulkan backends ship in a single
  `HopaaCode_UME_AllInOne_Setup_x64.exe`; no separate GPU Pack is needed.
- **Start with Windows** is a default installer section and writes the per-user `Run` entry.
- **Per-user, no admin rights.** Data stays in `%LOCALAPPDATA%\HopaaCode\UME` and survives
  upgrades and uninstalls.

### Everything from 0.2.0 still ships

- Permissioned tool registry, approval gate, reverse-engineering workbench, MCP client and
  server, free/uncensored/paid model filters, seven themes, native Win32 + WebView2 window,
  local llama.cpp inference, cloud adapters, plugins, verified updates, portable edition.
- 0.1.0 throughput measurements are preserved (SmolLM2-135M-Instruct Q4_K_M: CPU 112.68 tok/s,
  CUDA 425.04 tok/s, Vulkan 280.75 tok/s on the reference machine).

## Downloads

| File | Description | Size |
| --- | --- | --- |
| `HopaaCode_UME_AllInOne_Setup_x64.exe` | Installer with CPU + CUDA + Vulkan backends (per-user) | ~366 MB |
| `HopaaCode_UME_Source.zip` | Buildable source (no models) | ~3.5 MB |
| `SHA256SUMS.txt` | SHA-256 digests for the files above | — |

## Installation

1. Run `HopaaCode_UME_AllInOne_Setup_x64.exe`.
2. Accept the license, choose a directory (spaces supported), optionally add a desktop shortcut.
3. Finish and launch. The desktop app starts its engine and shows the interface in its window.

No administrator rights are required. Data is stored in `%LOCALAPPDATA%\HopaaCode\UME` and is
kept on upgrade and uninstall (silent uninstall always keeps it).

### GPU backends

The All-in-One installer already contains the CUDA and Vulkan backends. After installing, load a
model and open **Hardware Monitor**; a backend is reported as `experimental` until a GPU run has
actually succeeded on that machine. A current graphics driver is required; no CUDA toolkit is
needed. A separate `HopaaCode_UME_GPU_Setup_x64.exe` is still available for CPU-only installs.

## First steps

1. Open **AI Chat**. Agent mode is on; type a request and watch the steps and approval cards.
2. Open **Provider Manager** to add a cloud provider or point at a local server, then enable
   **GodMode** and tick the models that should race.
3. Open **Model Library** and use **Browse...** or **Scan folder...** to add a `.gguf` model for
   local inference.
4. Open **Agent Workspace** to edit the default agent's policy, roots, shell allow-list and
   tools.
5. Open **Settings** to pick a theme and check the startup and port settings.

## Verified on the reference machine

Reference: Intel Core i7-11850H (8C/16T), 15.2 GB RAM, NVIDIA RTX A3000 Laptop 6 GB,
Windows 11 x64.

- Native test suite: **478 checks, 0 failures**, including the new GodMode tests (config
  round-trip, judge pick, tool-call preference, failed racer, no racers, single racer).
- Desktop UI: TypeScript and production Vite build clean.
- Agent chat verified end-to-end against a local mock OpenAI endpoint: file read → tool result
  → final answer, and command request → approval event → approve → execution → completion.
- GodMode verified with two racers: the filter ran both models, preferred the tool-call reply,
  and the fallback scorer selected the same winner.
- Release build produced the All-in-One installer and the source archive, and the staged
  engine reported version 0.3.1 with the default agent present.
- A real failed provider call was reproduced against a live OpenAI-compatible provider: the
  run failed with an explicit quota/rate-limit message and the chat now shows that message in
  the Agent activity list.

## System requirements

- Windows 10 version 1809 or later, or Windows 11, 64-bit.
- x86-64 CPU with SSE4.2 (AVX2 recommended).
- 8 GB RAM minimum, 16 GB recommended.
- Microsoft Edge WebView2 Runtime for the desktop window (present on Windows 11 and most
  Windows 10 systems).
- ~1.5 GB disk for the All-in-One install, plus space for model files.
- No administrator rights and no separate runtime installation required.

## Known limitations

- Vulkan was verified on the reference NVIDIA GPU; AMD and Intel Vulkan devices are untested.
- DirectML is not implemented.
- Disassembly supports x86 and x86-64 only; ARM64 is reported as unsupported.
- The reverse-engineering tools inspect and patch files; they are not a symbolic decompiler
  and do not reconstruct source code.
- Cloud adapters and the G0DM0D3 protocol are verified against a local mock and the documented
  formats; no live paid provider call was made during tests. Add your own keys to use them.
- GodMode races chat turns only; token streaming (`/api/chat/stream`) is unchanged.
- GodMode needs at least one usable racer; with none configured it returns a clear error.
- Plugins are process-isolated with a timeout, not OS-sandboxed, and are not signature-verified.
- Updates are checked and downloaded with SHA-256 verification but are never installed
  automatically.
- No TLS; LAN exposure is opt-in and sends the bearer token unencrypted.
- One active local model at a time; concurrent generation returns `busy`.
- The installers are unsigned; verify SHA-256 digests before running.
- Clean-VM install validation was not performed; testing used isolated temp directories.

## Integrity

Verify downloads before use, for example:

```powershell
Get-FileHash .\HopaaCode_UME_AllInOne_Setup_x64.exe -Algorithm SHA256
```

Compare against `SHA256SUMS.txt`. A mismatch means the file is not the released artifact.

## License and ownership

Proprietary. Copyright © 2026 HopaaCode. All rights reserved. See `LICENSE`,
`PROPRIETARY_LICENSE.txt` and `THIRD_PARTY_NOTICES.txt`. Third-party components remain under
their own licenses. The bundled distorm3 decoder is BSD licensed; miniz is MIT licensed.

## Contact

<https://www.facebook.com/share/1AH7px8mXe/>
