import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import { parse } from "yaml";

const contentRoot = path.join(process.cwd(), "src", "content");

function parseDocument(source, id) {
  const match = source.match(
    /^---\s*\r?\n([\s\S]*?)\r?\n---\s*(?:\r?\n|$)([\s\S]*)$/,
  );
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

export const getContent = cache(async function getContent(collection, id) {
  const base = path.resolve(contentRoot, collection);
  const markdownFile = path.resolve(base, `${id}.md`);
  const mdxFile = path.resolve(base, `${id}.mdx`);

  try {
    return parseDocument(await readFile(markdownFile, "utf8"), id);
  } catch (error) {
    try {
      return parseDocument(await readFile(mdxFile, "utf8"), id);
    } catch (innerError) {
      console.warn(
        `Content not found: ${collection}/${id}. Returning dummy data.`,
      );
      return {
        id,
        data: { title: "Dummy Title", description: "Dummy Description" },
        body: "This is dummy content to prevent errors.",
      };
    }
  }
});

export async function getContentCollection(collection) {
  try {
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
          try {
            return parseDocument(
              await readFile(path.join(base, entry.name), "utf8"),
              id,
            );
          } catch (e) {
            return null;
          }
        }),
    );

    return documents.filter((doc) => doc !== null && !doc.data.draft);
  } catch (error) {
    console.warn(`Collection not found: ${collection}. Returning empty list.`);
    return [];
  }
}
