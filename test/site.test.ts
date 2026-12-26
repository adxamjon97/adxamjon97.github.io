// Checks the built site in dist/: run `bun run build` first.
import { expect, test } from "bun:test";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const dist = join(import.meta.dir, "../dist");
const pages = readdirSync(dist, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".html") && statSync(join(dist, f)).isFile());
const read = (f: string) => readFileSync(join(dist, f), "utf8");
const real = pages.filter((f) => !read(f).includes('http-equiv="refresh"'));

test("old article addresses still open", () => {
  for (const a of ["2021/05/02/cpp-boshlash", "2021/05/02/csharp-cheatsheet", "2021/05/02/php-cheatsheet", "2021/05/05/java-boshlash", "2021/06/05/chiziqli-fazo"])
    expect(real).toContain(`${a}/index.html`);
});

test("every internal link and file exists", () => {
  for (const page of real)
    for (const [, url] of read(page).matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      const [path, hash] = url.split("#");
      const file = path.endsWith("/") ? join(dist, path, "index.html") : join(dist, path);
      expect(existsSync(file), `${page}: ${url}`).toBe(true);
      if (hash) expect(readFileSync(file, "utf8")).toContain(`id="${hash}"`);
    }
});

test("each page has a language, a title, a description and one h1", () => {
  for (const page of real) {
    const html = read(page);
    expect(html).toMatch(/<html lang="(uz|ru|en)"/);
    expect(html).toMatch(/<title>[^<]+<\/title>/);
    expect(html).toMatch(/name="description" content="[^"]+"/);
    expect(html.match(/<h1[ >]/g)?.length, page).toBe(1);
    for (const [img] of html.matchAll(/<img [^>]*>/g)) expect(img).toMatch(/ alt(=|\s|>)/);
  }
});

test("Uzbek pages use the new alphabet", () => {
  for (const page of ["uz/index.html", "uz/nimada-ishlayman/index.html"]) {
    const text = read(page).replace(/<(style|script|head)[\s\S]*?<\/\1>|<[^>]*>/g, " ").replace(/English|Text search|CheatSheet|Arch Linux|PyTorch|watch-video|Apache/g, "");
    expect(text.match(/\S*(?:sh|ch|[og][ʻ‘'’])\S*/gi) ?? []).toEqual([]);
  }
});

test("Russian opens first, then English, then Uzbek", () => {
  expect(read("index.html")).toContain('<html lang="ru"');
  const order = [...read("index.html").matchAll(/<a href="[^"]*" lang="(\w\w)"/g)].map((m) => m[1]);
  expect(order).toEqual(["ru", "en", "uz"]);
});

test("the catalog has the same entries in every language, each with a link and a logo", () => {
  const names = ["instrumenty/index.html", "en/tools/index.html", "uz/nimada-ishlayman/index.html"].map((page) => {
    const entries = read(page).match(/<li data-entry[\s\S]*?<\/li>/g) ?? [];
    for (const e of entries) {
      expect(e).toMatch(/<a href="https?:\/\/[^"]+"/);
      expect(e).toMatch(/<img src="\/logos\/|class="logo txt"/);
    }
    return entries.map((e) => e.match(/<a href="([^"]+)"/)![1]);
  });
  expect(names[0].length).toBeGreaterThan(50);
  expect(new Set(names[0]).size).toBe(names[0].length);
  expect(names[1]).toEqual(names[0]);
  expect(names[2]).toEqual(names[0]);
});

test("nothing private is published", () => {
  for (const page of pages) expect(read(page)).not.toMatch(/@gmail|\/home\/|\/mnt\/|Nizametdinov/i);
});
