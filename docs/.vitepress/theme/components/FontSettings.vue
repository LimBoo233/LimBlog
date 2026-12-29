<script setup>
import CodePreview from './code-preview.md'
import { fontSettings, fontCategories, customFontCategories, defaultCodeFonts, fontList, saveFonts, resetFonts } from '../utils/fonts'
function chooseFont(target, category) {
  fontSettings.targets[target] = category
  saveFonts()
}
const targets = [{ id: 'body', label: '正文' }, { id: 'heading', label: '标题' }]
</script>

<template>
  <div class="font-workbench">
    <div class="font-settings">
      <section class="appearance-settings">
        <h3>主题配色</h3>
        <slot name="appearance" />
      </section>
      <fieldset v-for="target in targets" :key="target.id">
        <legend>{{ target.label }}字体</legend>
        <div class="font-options">
          <button
            v-for="category in fontCategories"
            :key="category.id"
            type="button"
            :aria-pressed="fontSettings.targets[target.id] === category.id"
            @click="chooseFont(target.id, category.id)"
          >
            {{ category.label }}
          </button>
        </div>
      </fieldset>
      <details>
        <summary>自定义字体</summary>
        <p>按优先顺序填写已安装的字体，用逗号分隔。</p>
        <label v-for="category in customFontCategories" :key="category.id">
          <span>{{ category.label }}</span>
          <input :value="fontList(category.id)" maxlength="150" @input="fontSettings.families[category.id] = $event.target.value; saveFonts()" />
        </label>
        <div class="code-font-setting">
          <label for="lab-code-font">代码字体</label>
          <input id="lab-code-font" v-model="fontSettings.codeFamily" maxlength="150" :placeholder="defaultCodeFonts" aria-describedby="lab-code-font-help" @input="saveFonts" />
          <p class="settings-note" id="lab-code-font-help">留空使用默认代码字体。</p>
        </div>
      </details>
      <button class="font-reset" type="button" @click="resetFonts">
        <span aria-hidden="true">↺</span> 恢复默认字体
      </button>
    </div>

    <section class="font-preview" aria-label="实时预览">
      <div class="preview-label">实时预览</div>
      <div class="vp-doc">
        <article>
          <h3>午后的书页</h3>
          <p>午后的光落在书页上，风从窗外轻轻经过。翻过一页，刚才读到的那句话还留在心里。</p>
          <p lang="en">A little sunlight, a quiet room, and one more page.</p>
          <CodePreview />
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.font-workbench {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  align-items: start;
  --reading-gap: clamp(24px, 4vw, 48px);
  gap: var(--reading-gap);
  padding-block: 8px;
}

.font-settings {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 22px 12px;
  align-items: start;
}

.appearance-settings, fieldset {
  grid-column: 1 / -1;
  min-width: 0;
  padding: 0;
  margin: 0;
  border: 0;
}

.appearance-settings h3, legend {
  margin: 0 0 9px;
  padding: 0;
  font-size: 14px;
  font-weight: 600;
}

.font-options {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 4px;
  padding: 4px;
  background: var(--vp-c-default-soft);
  border-radius: 10px;
}

.font-options button {
  min-height: 38px;
  font-size: 13px;
  color: var(--vp-c-text-2);
  border-radius: 7px;
}

.font-options button:hover { color: var(--vp-c-text-1); }
.font-options button[aria-pressed="true"] {
  color: var(--vp-c-text-1);
  font-weight: 600;
  background: var(--vp-c-bg);
  box-shadow: var(--shadow-sm);
}

details { grid-column: 1 / -1; grid-row: 4; }
summary, .font-reset {
  font-size: 13px;
  line-height: 32px;
  cursor: pointer;
  color: var(--vp-c-text-2);
}
summary { width: fit-content; }
.font-reset { grid-column: 2; grid-row: 4; }
summary:hover, .font-reset:hover { color: var(--vp-c-brand-1); }
details p { margin: 6px 0 0; color: var(--vp-c-text-2); font-size: 13px; }
label { display: block; margin: 14px 0 6px; font-size: 13px; }
input {
  display: block;
  width: 100%;
  margin-top: 6px;
  padding: 9px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}
:is(input, button, summary):focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}

.font-preview {
  position: sticky;
  top: calc(var(--vp-nav-height) + 24px);
  min-width: 0;
  padding-inline-start: var(--reading-gap);
  border-inline-start: 1px solid var(--vp-c-divider);
  overflow-wrap: anywhere;
}
.preview-label {
  font: 500 12px/1.5 var(--vp-font-family-base);
  color: var(--vp-c-text-2);
  letter-spacing: 0.08em;
}
.font-preview h3 { margin-top: 18px; }
.font-preview :deep(div[class*='language-']) { margin: 20px 0 0; border-radius: 8px; }

@media (max-width: 840px) {
  .font-workbench { grid-template-columns: minmax(0, 1fr); }
  .font-preview {
    position: static;
    padding-inline-start: 0;
    border-inline-start: 0;
    padding-top: 24px;
    border-top: 1px solid var(--vp-c-divider);
  }
}
@media (max-width: 540px) {
  .font-settings { row-gap: 16px; }
  .font-options button { font-size: 12px; }
}
</style>
