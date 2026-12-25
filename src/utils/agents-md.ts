const ULTRACITE_RULES_START = "<!-- BEGIN:ultracite-agent-rules -->";
const ULTRACITE_RULES_START_RE = /^<!-- BEGIN:ultracite-agent-rules -->\r?$/mu;

export function prependBeforeUltraciteRules(opts: {
  content: string;
  prepend: string;
}): string {
  const match = ULTRACITE_RULES_START_RE.exec(opts.content);
  if (!match) {
    throw new Error(
      `Expected AGENTS.md to contain "${ULTRACITE_RULES_START}".`
    );
  }

  const prepend = opts.prepend.trimEnd();
  return `${opts.content.slice(0, match.index)}${prepend}\n\n${opts.content.slice(match.index)}`;
}
