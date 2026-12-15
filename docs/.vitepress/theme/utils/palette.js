export const paletteStorageKey = 'vp-color-palette'
export const rosePinePalette = 'rose-pine'

// Apply the stored choice before the first paint, including on direct article visits.
export const restorePaletteScript = `
try {
  const key = ${JSON.stringify(paletteStorageKey)}
  const rosePine = ${JSON.stringify(rosePinePalette)}
  const saved = localStorage.getItem(key)
  if (saved === rosePine || saved === 'pine-ink') {
    document.documentElement.dataset.palette = rosePine
    if (saved !== rosePine) localStorage.setItem(key, rosePine)
  }
} catch {}
`
