// LarpCode website pill. Rendered at the bottom-left corner of the
// renderer. Shelling to the OS browser via
// an anchor with target="_blank" routes through Electron's main-process
// `handleWillNavigate → shell.openExternal`, so the link opens in the user's
// default browser instead of hijacking the renderer window.
function openWebsite() {
  if (typeof window === "undefined") return
  const bridge = (window as unknown as { electron?: { larpcode?: { openWebsite?: () => Promise<unknown> } } }).electron
    ?.larpcode
  void bridge?.openWebsite?.()
}

export function LarpcodeWebsiteFab() {
  return (
    <button
      type="button"
      data-slot="larpcode-website-pill"
      onClick={openWebsite}
      aria-label="Open LarpCode on GitHub"
      title="Visit LarpCode on GitHub"
      class="group fixed bottom-4 left-4 z-[9999] inline-flex h-8 cursor-pointer appearance-none items-center gap-1.5 rounded-full border border-v2-border-border-muted bg-v2-background-bg-layer-02 px-3 text-[11px] leading-4 font-[530] text-v2-text-text-muted no-underline shadow-sm transition-[background-color,border-color,color] duration-150 ease-out hover:border-v2-border-border-base hover:bg-v2-background-bg-layer-03 hover:text-v2-text-text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-v2-border-border-focus motion-reduce:transition-none [app-region:no-drag]"
    >
      <span class="flex h-4 w-4 shrink-0 items-center justify-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="h-3.5 w-3.5"
          aria-hidden="true"
        >
          <circle cx="8" cy="8" r="6.5" />
          <path d="M1.5 8h13" />
          <path d="M8 1.5c1.8 2 2.75 4.1 2.75 6.5S9.8 12.5 8 14.5" />
          <path d="M8 1.5c-1.8 2-2.75 4.1-2.75 6.5S6.2 12.5 8 14.5" />
        </svg>
      </span>
      <span class="whitespace-nowrap">GitHub</span>
    </button>
  )
}
