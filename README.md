# adxamjon97.github.io

My site: projects, principles, the tools I use and a few articles. In Russian, English and Uzbek.

Built with [Astro](https://astro.build) and [Bun](https://bun.sh). Every push to `master` is built, tested and published by GitHub Actions.

```sh
bun install
bun run dev      # http://localhost:4321
bun run build && bun test
```

- Texts in three languages: `src/i18n.ts`
- Articles: `src/content/articles/`, one Markdown file each; `path` is the address
