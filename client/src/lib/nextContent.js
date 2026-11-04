import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { parse } from "yaml";

const contentRoot = path.join(process.cwd(), "src", "content");

function parseDocument(source, id) {
  const match = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*(?:\r?\n|$)([\s\S]*)$/);
  if (!match) {
    throw new Error(`Missing YAML frontmatter in content entry "${id}"`);
  }

  const body = match[2]
    .replace(/<Button\b([^>]*)\/>/g, (_, attributes) => {
      const label = attributes.match(/\blabel="([^"]*)"/)?.[1] ?? "Button";
      const link = attributes.match(/\blink="([^"]*)"/)?.[1] ?? "#";
      return `**[${label}](${link})**`;
    })
    .replace(/<Notice\b[^>]*>([\s\S]*?)<\/Notice>/g, "\n> $1\n")
    .replace(/<Tabs\b[^>]*>|<\/Tabs>/g, "")
    .replace(/<Tab\s+name="([^"]+)"[^>]*>/g, "\n### $1\n")
    .replace(/<\/Tab>/g, "")
    .replace(/<Accordion\b[^>]*title="([^"]+)"[^>]*>/g, "\n#### $1\n")
    .replace(/<\/Accordion>/g, "")
    .replace(/<Video\b[^>]*src="([^"]+)"[^>]*\/>/g, "\n[Watch video]($1)\n");

  return {
    id,
    data: parse(match[1]) ?? {},
    body,
  };
}

export async function getContent(collection, id) {
  const base = path.resolve(contentRoot, collection);
  const markdownFile = path.resolve(base, `${id}.md`);
  const mdxFile = path.resolve(base, `${id}.mdx`);
  if (
    !markdownFile.startsWith(`${base}${path.sep}`) ||
    !mdxFile.startsWith(`${base}${path.sep}`)
  ) {
    throw new Error(`Invalid content entry "${id}"`);
  }

  try {
    return parseDocument(await readFile(markdownFile, "utf8"), id);
  } catch (error) {
    if (error?.code !== "ENOENT") throw error;
    return parseDocument(await readFile(mdxFile, "utf8"), id);
  }
}

export async function getContentCollection(collection) {
  const base = path.resolve(contentRoot, collection);
  const entries = await readdir(base, { withFileTypes: true });
  const documents = await Promise.all(
    entries
      .filter(
        (entry) =>
          entry.isFile() &&
          /\.(?:md|mdx)$/.test(entry.name) &&
          !entry.name.startsWith("-"),
      )
      .map(async (entry) => {
        const id = entry.name.replace(/\.(?:md|mdx)$/, "");
        return parseDocument(
          await readFile(path.join(base, entry.name), "utf8"),
          id,
        );
      }),
  );

  return documents.filter((document) => !document.data.draft);
}
