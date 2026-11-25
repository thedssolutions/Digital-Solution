export function linkifyEmails(input) {
  if (!input || typeof input !== "string") return input;

  let result = "";
  let i = 0;
  let insideAnchor = false;

  while (i < input.length) {
    if (input[i] === "<") {
      const closingBracketIndex = input.indexOf(">", i);
      if (closingBracketIndex === -1) {
        result += input.slice(i);
        break;
      }

      const tag = input.slice(i, closingBracketIndex + 1);
      const tagLower = tag.toLowerCase();

      if (tagLower.startsWith("<a")) {
        insideAnchor = true;
      }
      if (tagLower.startsWith("</a")) {
        insideAnchor = false;
      }

      result += tag;
      i = closingBracketIndex + 1;
      continue;
    }

    if (insideAnchor) {
      result += input[i];
      i += 1;
      continue;
    }

    const match = input
      .slice(i)
      .match(/[A-Z0-9._%+\-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
    if (match && match.index === 0) {
      const email = match[0];
      result += `<a href="mailto:${email}" class="mailto-link">${email}</a>`;
      i += email.length;
      continue;
    }

    result += input[i];
    i += 1;
  }

  return result;
}
