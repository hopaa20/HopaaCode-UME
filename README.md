# HopaaCode UME

**Universal Model Engine â€” ONE ENGINE. EVERY MODEL. UNLIMITED POSSIBILITIES.**

HopaaCode UME is a native Windows desktop application for running GGUF language models on
your own hardware, with optional cloud providers, agents, multi-model pipelines, plugins and
an authenticated local OpenAI-compatible API. It opens a real Win32 + WebView2 window â€” not a
browser tab.

- **Version:** 0.1.0
- **Platform:** Windows 10 (1809+) and Windows 11, x64
- **Website:** https://hopaa20.github.io/HopaaCode-UME/
- **Owner:** HopaaCode â€” https://www.facebook.com/share/1AH7px8mXe/

## Download

| File | Size | SHA-256 |
| --- | --- | --- |
| [Windows installer](https://github.com/hopaa20/HopaaCode-UME/releases/latest/download/HopaaCode_UME_Setup_x64.exe) | 12.7 MB | `bc9ae1cb9ff2ce5c719f682279eadde1047eced87c31d42d6b4fe90d0eb4d53d` |
| [Portable edition](https://github.com/hopaa20/HopaaCode-UME/releases/latest/download/HopaaCode_UME_Portable_x64.zip) | 23.5 MB | `51ace145777ead3fefe868bddb083d32624a2c81f1e527faf55c3ffd0fb0be1e` |
| [GPU Pack (CUDA / Vulkan)](https://github.com/hopaa20/HopaaCode-UME/releases/latest/download/HopaaCode_UME_GPU_Setup_x64.exe) | 353.6 MB | `d585d8932f983eef23f9b1e78e0f7b84422630f49b0146c9e74835be725df35b` |
| [Release notes (PDF)](https://github.com/hopaa20/HopaaCode-UME/releases/latest/download/HopaaCode_UME_Release_Notes.pdf) | 10.5 KB | `64dac2c48da018bde975a9858a21ecdcc3d54154cad6deb42738a12261c9582f` |

The full checksum list is available as
[HopaaCode_UME_SHA256SUMS.txt](https://github.com/hopaa20/HopaaCode-UME/releases/latest/download/HopaaCode_UME_SHA256SUMS.txt)
and in [SHA256SUMS.txt](SHA256SUMS.txt).

> **Update 2026-12-08 — cloud chat fix.** The 0.1.0 packages were rebuilt so Chat can select a
> configured provider, load its live model list and route the request explicitly. The SHA-256
> digests changed: if you installed the earlier build, download again and check the checksums.
> Details: [discussions/2](https://github.com/hopaa20/HopaaCode-UME/discussions/2).

> **Unsigned build.** SmartScreen may warn. Verify every file against the published SHA-256
> digest before running it.

## Highlights

- Native Windows shell (`ume_shell.exe`) hosting the UI in WebView2.
- Real local inference through llama.cpp with streamed output and measured throughput.
- Model library, GGUF inspection, runtime manager and measured benchmarks.
- OpenAI-compatible and Anthropic adapters with DPAPI-stored keys and model discovery.
- Chat model-source selector: local engine or a configured provider, with its live model list.
- Agent workspace, planner â†’ worker â†’ critic pipelines and persisted run history.
- Out-of-process plugins with a hard timeout and an invoke tester.
- Authenticated loopback API, update check and SHA-256 verified downloads.
- English and Arabic, light and dark themes, fifteen sections.

## What this release does not claim

- DirectML is not implemented; the app reports it as unavailable.
- Cloud adapters are verified against a local mock, not a live paid provider call.
- The installers are unsigned; code signing is pending a certificate.
- Plugins are process-isolated with a timeout, not OS-sandboxed or signature-verified.
- Clean-VM installation validation has not been performed yet.

## Membership

Membership is handled through GitHub. Open a
[membership request](https://github.com/hopaa20/HopaaCode-UME/issues/new?template=membership.yml);
the maintainer reviews it and applies the `member` label. There is no separate password and
no imitation login. The site shows the real count of approved requests.

Discussion happens in the [community forum](https://github.com/hopaa20/HopaaCode-UME/discussions)
(Announcements, General, Ideas, Q&A, Polls, Show and tell). The 0.1.0 announcement is posted
there in Arabic and English.

## Admin

The [admin console](https://hopaa20.github.io/HopaaCode-UME/admin.html) links to GitHub
repository settings, issues, releases, actions and Pages. Access is enforced by GitHub; the
page itself stores no credentials and grants nothing.

## Source code

The source is kept private. Published binaries are complete, self-contained builds. This
repository hosts the public site, documentation and release downloads only.

## License

Proprietary. See [LICENSE](LICENSE). No license is granted to copy, modify or redistribute
the software without written permission from the copyright holder. Third-party components
keep their own licenses.

## Contact

https://www.facebook.com/share/1AH7px8mXe/
