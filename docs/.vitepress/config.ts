import { defineConfig } from "vitepress";
import markdownItMark from "markdown-it-mark";
import {
  groupIconMdPlugin,
  groupIconVitePlugin,
} from "vitepress-plugin-group-icons";
import { MermaidMarkdown, MermaidPlugin } from "vitepress-plugin-mermaid";
import { RSSOptions, RssPlugin } from "vitepress-plugin-rss";
// 引入自动生成的侧边栏配置
import { sidebar } from "./sidebar-config";
import { restorePaletteScript } from "./theme/utils/palette.js";
import { codeThemes, rosePineCodeThemes } from "./theme/utils/rose-pine-highlight";

const baseUrl = "https://limboo233.top";
const RSS: RSSOptions = {
  title: "LimBoo233的笔记空间",
  description: "保留自己的智慧",
  baseUrl,
  copyright: "Copyright (c) 2026, LimBoo233",
  language: "zh-CN",
  ignoreHome: true,
  filter: () => true,
};

// https://vitepress.vuejs.org/config/app-configs
export default defineConfig({
  title: "LimBoo233的笔记空间", // 你的网站标题
  description: "保留自己的智慧", // 你的网站描述
  lang: "zh-CN", // 设置语言

  head: [
    ["script", {}, restorePaletteScript],
    ["link", { rel: "icon", href: "/images/favicon2.PNG" }],
    [
      "link",
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: "RSS",
        href: "/feed.rss",
      },
    ],

    // SEO 优化标签
    [
      "meta",
      {
        name: "keywords",
        content: "Unity, C#, 编程, 游戏开发, 笔记, 学习, LimBoo233",
      },
    ],
    ["meta", { name: "author", content: "LimBoo233" }],
    ["meta", { name: "robots", content: "index, follow" }],

    // 结构化数据
    [
      "script",
      { type: "application/ld+json" },
      JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "LimBoo233的笔记空间",
        description: "保留自己的智慧 - Unity、C#、游戏开发学习笔记",
        url: "https://limboo233.top",
        author: {
          "@type": "Person",
          name: "LimBoo233",
        },
        inLanguage: "zh-CN",
      }),
    ],
  ],

  lastUpdated: true, // 启用最后更新时间

  markdown: {
    lineNumbers: true, // 显示行号
    math: true, // 启用数学公式支持
    theme: codeThemes,
    async shikiSetup(shiki) {
      await shiki.loadTheme(...rosePineCodeThemes);
    },

    config: (md) => {
      md.use(markdownItMark);
      md.use(groupIconMdPlugin);
      md.use(MermaidMarkdown);

      md.core.ruler.before("inline", "example-alert", ({ tokens }) => {
        for (let i = 0; i < tokens.length; i++) {
          const open = tokens[i];
          const paragraph = tokens[i + 1];
          const content = tokens[i + 2];
          if (open.type !== "blockquote_open" || paragraph?.type !== "paragraph_open" || content?.type !== "inline") continue;

          const marker = /^\[!EXAMPLE\]([^\n]*)/i.exec(content.content);
          if (!marker) continue;

          const close = tokens.find((token, index) =>
            index > i && token.type === "blockquote_close" && token.level === open.level,
          );
          if (!close) continue;

          open.type = "example_alert_open";
          close.type = "example_alert_close";
          open.tag = close.tag = "div";
          open.meta = { title: marker[1].trim() || "示例" };
          content.content = content.content.slice(marker[0].length).trimStart();
          if (!content.content) tokens.splice(i + 1, 3);
        }
      });
      md.renderer.rules.example_alert_open = (tokens, idx) => {
        const title = md.utils.escapeHtml(tokens[idx].meta.title);
        return `<div class="example custom-block github-alert"><p class="custom-block-title">${title}</p>\n`;
      };

      md.renderer.rules.table_open = () => '<div class="markdown-table-scroll"><table>\n';
      md.renderer.rules.table_close = () => '</table></div>\n';

      // 自动在 h1 标签后添加表头组件
      md.renderer.rules.heading_close = (tokens, idx, options, env, slf) => {
        // First, get the default rendered HTML (e.g., "</h1>")
        let htmlResult = slf.renderToken(tokens, idx, options);

        // Then, if it's an h1 tag, append your component
        if (tokens[idx].tag === "h1") {
          htmlResult += `<ArticleMetadata />`;
        }

        // Finally, return the combined HTML
        return htmlResult;
      };
    },
  },
  vite: {
    plugins: [
      groupIconVitePlugin({
        customIcon: {
          cs: "vscode-icons:file-type-csharp",
          java: "vscode-icons:file-type-java",
          powershell: `catppuccin:powershell`,
          json: `catppuccin:json`,
          markdown: `catppuccin:markdown`,
          py: `catppuccin:python`,
          lua: `catppuccin:lua`,
          cpp: `catppuccin:cpp`,
          go: `catppuccin:go`,
          bash: `catppuccin:bash`,
          xml: `catppuccin:xml`,
          kotlin: `catppuccin:kotlin`,
          scala: `catppuccin:scala`,
          macos: `catppuccin:macos`,
          pacman: `catppuccin:folder-linux`,
          // https://icon-sets.iconify.design/
        },
      }),
      MermaidPlugin(),
      RssPlugin(RSS),
    ],
    optimizeDeps: {
      // include mermaid
      include: ["mermaid"],
    },
    ssr: {
      noExternal: ["mermaid"],
    },
  },

  // -- 主题配置 --
  themeConfig: {
    // logo
    logo: "/images/favicon.PNG",

    // 顶部导航栏
    nav: [
      { text: "首页", link: "/" },
      {
        text: '<span class="labs-nav-entry" title="Labs · 实验室"><span class="labs-nav-icon" aria-hidden="true"></span><span class="labs-nav-label">Labs</span></span>',
        link: "/Labs",
      },
    ],

    // markdown 右侧目录信息
    outline: {
      level: [2, 3],
      label: "页面导航",
    },

    // 本地搜索功能
    search: {
      provider: "local",
    },

    // 侧边栏（使用自动生成的配置）
    sidebar,
  },

  sitemap: {
    hostname: "https://limboo233.top",
  },
});
