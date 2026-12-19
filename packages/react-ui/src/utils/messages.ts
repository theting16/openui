import {
  lookupArtifactRenderer,
  useArtifactRendererRegistry,
  type Message,
  type ToolActivity,
} from "@openuidev/react-headless";
import { parseMessage, type ParsedMessage } from "@openuidev/react-lang";

type ArtifactRendererRegistry = ReturnType<typeof useArtifactRendererRegistry>;

/** Id of the "live" assistant message in a thread, or null. Shared by the
 *  thread and the assistant component to decide which message is streaming. */
export function getLastAssistantMessageId(messages: Message[]): string | null {
  for (let i = messages.length - 1; i >= 0; i--) {
    const role = messages[i]?.role;
    if (role === "assistant") return messages[i]!.id;
    if (role === "user") return null;
  }
  return null;
}

/** Activities whose tool has a matched artifact/search renderer — the ones that
 *  render a rich preview outside the raw timeline. */
export function getMatchedRendererActivities(
  registry: ArtifactRendererRegistry,
  activities: ToolActivity[],
): ToolActivity[] {
  return activities.filter((a) => !!(registry && lookupArtifactRenderer(registry, a.toolName)));
}

/** parseMessage, plus older stored XML: `<content version="2">root = A()</content><context>[1]</context>` */
export function readMessage(raw: string, streaming = false): ParsedMessage {
  const parsed = parseMessage(raw, { streaming });
  if (raw.includes("]]>openui:")) return parsed;
  let content = parsed.content;
  let context: unknown = null;
  const contextOpen = content.indexOf("<context>");
  const contextClose = content.lastIndexOf("</context>");
  if (
    contextOpen >= 0 &&
    contextClose >= contextOpen + "<context>".length &&
    content.slice(contextClose + "</context>".length).trim() === ""
  ) {
    const contextText = content.slice(contextOpen + "<context>".length, contextClose);
    context = contextText;
    content = content.slice(0, contextOpen).trimEnd();
    try {
      context = JSON.parse(contextText);
    } catch {
      // Not JSON: keep the raw text, like parseMessage.
    }
  }
  if (content.startsWith("<content")) {
    const openingEnd = content.indexOf(">");
    const closingStart = content.lastIndexOf("</content>");
    if (
      openingEnd >= 0 &&
      closingStart >= openingEnd + 1 &&
      content.slice(closingStart + "</content>".length).trim() === ""
    ) {
      content = content.slice(openingEnd + 1, closingStart);
    }
  }
  return { ...parsed, content, context };
}

/** True when content has OpenUI Lang: a ```openui-lang fence or an unfenced `root =` line. */
export function hasLangSyntax(content: string | null | undefined): boolean {
  return !!content && (content.includes("```openui-lang") || /(^|\n)\s*root\s*=/.test(content));
}
