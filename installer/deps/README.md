# Installer dependencies

`script/stage-installer.ts` expects the Electron runtime here:

```
installer/deps/electron/electron.exe        Electron runtime (or a node_modules fallback)
```

It is a third-party binary and is intentionally not committed. Fetch it with:

```powershell
bun run script/fetch-electron.ts
```

The Electron version is pinned in `packages/desktop/package.json` and the
download is verified against the official `SHASUMS256.txt`.
