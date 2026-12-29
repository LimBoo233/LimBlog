<template>
    <div class="palette-switch" role="group" aria-label="主题配色">
      <button
        v-for="option in palettes"
        :key="option.id"
        type="button"
        class="palette-chip"
        :aria-pressed="palette === option.id"
        @click="setPalette(option.id)"
      >
        <span class="palette-swatch" :style="{ background: option.swatch }" aria-hidden="true"></span>
        {{ option.label }}
      </button>
    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { paletteStorageKey, rosePinePalette } from '../utils/palette'

const palettes = [
  { id: 'default', label: '默认 · 翠绿', swatch: '#3eaf7c' },
  { id: rosePinePalette, label: 'Rosé Pine', swatch: 'linear-gradient(135deg, #c4a7e7 50%, #ebbcba 50%)' },
]
const palette = ref('default')

const setPalette = (value) => {
  const root = document.documentElement
  palette.value = value

  if (value === 'default') {
    delete root.dataset.palette
  } else {
    root.dataset.palette = value
  }

  try {
    if (value === 'default') {
      localStorage.removeItem(paletteStorageKey)
    } else {
      localStorage.setItem(paletteStorageKey, value)
    }
  } catch {
    // The palette still applies for this visit if storage is unavailable.
  }
}

onMounted(() => {
  palette.value = document.documentElement.dataset.palette === rosePinePalette ? rosePinePalette : 'default'
})
</script>

<style scoped>
.palette-switch {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.palette-chip {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  min-height: 46px;
  border: 1px solid var(--vp-c-divider);
  background: transparent;
  color: inherit;
  font-size: 13px;
  padding: 6px;
  border-radius: 9px;
  cursor: pointer;
  transition: background-color var(--transition-base, 0.2s),
    color var(--transition-base, 0.2s),
    border-color var(--transition-base, 0.2s);
}

.palette-swatch { width: 16px; height: 16px; border-radius: 50%; }

.palette-chip:hover {
  background-color: var(--vp-c-bg-soft, rgba(0, 0, 0, 0.04));
}

.palette-chip[aria-pressed='true'] {
  background-color: var(--vp-c-brand-soft, rgba(136, 192, 208, 0.14));
  font-weight: 600;
  border-color: var(--vp-c-brand-1);
}

.palette-chip:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}
</style>
