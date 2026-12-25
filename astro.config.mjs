import { defineConfig } from "astro/config";
import { satteri } from "@astrojs/markdown-satteri";
import katex from "katex";

// Formulas become MathML at build time, so articles need no script and no extra fonts.
const tex = (value, displayMode) => katex.renderToString(value, { displayMode, output: "mathml", throwOnError: true });
const formulas = {
  name: "formulas",
  math: (node, ctx) => ctx.replaceNode(node, { type: "html", value: `<div class="math">${tex(node.value, true)}</div>` }),
  inlineMath: (node, ctx) => ctx.replaceNode(node, { type: "html", value: tex(node.value, false) }),
};

export default defineConfig({
  site: "https://adxamjon97.github.io",
  trailingSlash: "always",
  // Addresses of the old blog that have no page of their own now.
  redirects: { "/about.html": "/", "/projects/": "/", "/2020/01/29/hello-world/": "/", "/2021/04/26/latex-test/": "/" },
  devToolbar: { enabled: false },
  markdown: {
    processor: satteri({ features: { math: true, smartPunctuation: false }, mdastPlugins: [formulas] }),
    shikiConfig: { themes: { light: "github-light-high-contrast", dark: "github-dark-high-contrast" }, defaultColor: "light-dark()" },
  },
});
