// Map the MarkText Prism palette to the TextMate scopes used by Shiki.
function rosePineTheme(name: string, type: 'light' | 'dark', colors: Record<string, string>) {
  return {
    name,
    type,
    colors: { 'editor.foreground': colors.text, 'editor.background': colors.background },
    tokenColors: [
      { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: colors.comment } },
      { scope: ['keyword', 'storage'], settings: { foreground: colors.keyword } },
      { scope: ['string', 'constant.character', 'entity.other.attribute-name', 'markup.inserted'], settings: { foreground: colors.string } },
      { scope: ['constant.numeric', 'constant.language.boolean'], settings: { foreground: colors.number } },
      { scope: ['entity.name.function', 'support.function', 'entity.name.type', 'support.type', 'support.class'], settings: { foreground: colors.function } },
      { scope: ['entity.name.tag', 'constant.other', 'variable.other.property', 'invalid', 'markup.deleted'], settings: { foreground: colors.property } },
      { scope: ['punctuation'], settings: { foreground: colors.punctuation } },
      { scope: ['keyword.operator', 'markup.underline.link'], settings: { foreground: colors.operator } },
      { scope: ['string.regexp', 'variable'], settings: { foreground: colors.variable } },
    ],
  };
}

const dawn = rosePineTheme('limblog-rose-pine-dawn', 'light', {
  text: '#575279',
  background: '#f2e9e1',
  comment: '#9893a5',
  punctuation: '#797593',
  property: '#b4637a',
  number: '#d7827e',
  string: '#ea9d34',
  operator: '#56949f',
  function: '#286983',
  keyword: '#907aa9',
  variable: '#b4637a',
});

const dark = rosePineTheme('limblog-rose-pine', 'dark', {
  text: '#e0def4',
  background: '#1f1d2e',
  comment: '#6e6a86',
  punctuation: '#908caa',
  property: '#eb6f92',
  number: '#f6c177',
  string: '#31748f',
  operator: '#9ccfd8',
  function: '#ebbcba',
  keyword: '#c4a7e7',
  variable: '#f6c177',
});

export const codeThemes = {
  light: 'catppuccin-latte',
  dark: 'material-theme-ocean',
  'rose-pine-dawn': dawn.name,
  'rose-pine-dark': dark.name,
} as const;

export const rosePineCodeThemes = [dawn, dark];
