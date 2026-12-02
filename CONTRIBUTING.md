# Contributing to LarpCode

LarpCode is a Windows-focused community fork of [OpenCode](https://github.com/anomalyco/opencode).
Bug reports, fixes and documentation improvements are welcome. Open an
[issue](https://github.com/ReiAyanami0/LarpcodeV2/issues) before starting larger UI or core changes so
the approach can be agreed first.

Changes that belong in OpenCode itself (new providers, LSPs, formatters, core agent behavior) are best sent
upstream; new providers should be added to [models.dev](https://github.com/anomalyco/models.dev) first.

## Development

LarpCode requires the Bun version in the `packageManager` field of [`package.json`](./package.json) or newer. From the repository root:

```bash
bun install
bun dev [directory]
```

`bun dev` runs the V2 CLI and TUI. Pass a directory to open another project, or `.` to open this repository.

To test a development TUI against your installed background service and live sessions:

```bash
bun run dev:live [directory]
```

For web development, run the backend and app in separate terminals. Other interfaces have root scripts:

```bash
bun dev serve --port 4096
bun run dev:web
bun run dev:desktop
bun run dev:site
```

### Packages

- `packages/schema`: shared wire and storage contracts
- `packages/core`: domain behavior and persistence
- `packages/protocol`: public API definitions
- `packages/server`: HTTP server and runtime composition
- `packages/client`: generated TypeScript clients
- `packages/cli`: command-line entrypoint and service lifecycle
- `packages/tui`: terminal interface
- `packages/app`: shared web interface
- `packages/desktop`: Electron desktop application
- `packages/plugin`: plugin API

### Verification

Run typechecks, and tests where defined, from the affected package rather than the repository root:

```bash
cd packages/core
bun run test
bun typecheck
```

Follow package-specific instructions in nearby `AGENTS.md` files. After changing the public Protocol or Server `HttpApi`, run `bun run generate` from `packages/client`; never edit generated client files directly.

Follow the repository [style guide](./AGENTS.md).

## Pull Requests

- Base branches on `main` and keep each PR small and focused.
- Explain the problem and why the change fixes it, in your own words.
- For UI changes, include before-and-after screenshots or a short video.
- For logic changes, say what you tested and how a reviewer can check it.
- Make sure the CI checks (lint, typecheck, tests) pass.
- Reference the issue the PR fixes with `Fixes #123` when there is one.

### Use Conventional Titles

Use `type(scope): summary`. Supported types are `feat`, `fix`, `docs`, `chore`, `refactor`, and `test`. The scope is optional.

Examples:

- `docs: update contributing guide`
- `fix(tui): restore scroll position`
- `feat(app): add workspace search`

## Issues

Describe what you expected, what happened instead, and how to reproduce it. Include your LarpCode version
(`larpcode --version`) and Windows version. Questions are also welcome on the
[LarpCode Discord](https://discord.gg/CXXxz68BR5).
