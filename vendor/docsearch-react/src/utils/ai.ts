import { isDataUIPart, isToolUIPart, type TextUIPart } from 'ai';
import { marked, type Token } from 'marked';

import type { StoredAskAiState } from '../types';
import type {
  AggregatedToolCallPart,
  AIMessage,
  AIMessagePart,
  AIToolPart,
  AlgoliaMCPSearchOutputPart,
  SearchIndexOutputPart,
  SearchOutputPart,
  SearchToolPart,
  ToolCalls,
} from '../types/AskiAi';

import {
  isTokenOutputLimitError,
  readStringField,
  resolvePromptBlockingError,
} from './askAiBlockingMatchers';
import { sanitizeUrl, sanitizeUserInput } from './sanitize';

// Guardrails can interrupt a response after text has already been streamed.
// Use the complete fallback for rendering, feedback, and conversation storage.
export function resolveGuardrailFallback(message: AIMessage): AIMessage {
  if (message.role !== 'assistant') return message;

  // No findLast: unsupported on older Safari (see shouldSendAutomatically)
  type Part = AIMessage['parts'][number];
  const violation = message.parts.reduce<Part | undefined>(
    (found, part) =>
      part.type === 'data-guardrail-violation' &&
      typeof part.data.fallbackResponse === 'string' &&
      part.data.fallbackResponse.length > 0
        ? part
        : found,
    undefined
  );

  if (violation?.type !== 'data-guardrail-violation') return message;
  const fallbackResponse = violation.data.fallbackResponse;
  if (!fallbackResponse) return message;

  return {
    ...message,
    parts: [
      ...message.parts.filter((part) => part.type !== 'text'),
      { type: 'text', text: fallbackResponse, state: 'done' },
    ],
  };
}

export interface ExtractedLink {
  url: string;
  title?: string;
}

// A linked screenshot is one citation. Its alt text belongs to the outer
// link, and its thumbnail must not become a second source or a video cue.
function sourceLabel(tokens: Token[], nested: Set<Token>): string {
  return tokens
    .map((token) => {
      if (token.type === 'image' || token.type === 'link') nested.add(token);
      if ('tokens' in token && token.tokens) {
        return sourceLabel(token.tokens, nested);
      }
      if (token.type === 'br') return ' ';
      return 'text' in token ? token.text : '';
    })
    .join('');
}

export function extractLinksFromMessage(
  message: AIMessage | null
): ExtractedLink[] {
  const links = new Map<string, ExtractedLink>();

  for (const part of message?.parts ?? []) {
    if (part.type !== 'text' || !part.text) continue;

    // Lex each part independently, as MemoizedMarkdown does for the answer.
    // Marked visits parents before children, including in tables and lists.
    const nested = new Set<Token>();
    const tokens = marked.lexer(part.text, { gfm: true, breaks: true });
    marked.walkTokens(tokens, (token) => {
      if (token.type !== 'link' && token.type !== 'image') return;
      if (nested.has(token)) return;

      const explicit = token.type === 'image' || token.raw.startsWith('[');
      if (!explicit && !/^https?:\/\//i.test(token.text)) return;

      const label = sourceLabel(token.tokens ?? [], nested).trim();
      const url = sanitizeUrl(token.href);
      if (!url || links.get(url)?.title) return;

      links.set(url, explicit && label ? { url, title: label } : { url });
    });
  }

  return Array.from(links.values());
}

export const buildDummyAskAiHit = (
  query: string,
  messages: AIMessage[],
  chatId?: string
): StoredAskAiState => {
  const textPart = messages[0].parts.find((part) => part.type === 'text');
  const sanitizedText = textPart?.text ? sanitizeUserInput(textPart.text) : '';

  return {
    query,
    objectID: sanitizedText,
    chatId,
    messages,
    type: 'askAI',
    anchor: 'stored',
    // dummy content to make it a valid hit
    // this is useful to show it among other hits
    content: null,
    hierarchy: {
      lvl0: 'askAI',
      lvl1: sanitizedText, // use first message as hit name (sanitized to prevent XSS)
      lvl2: new Date().toISOString(),
      lvl3: null,
      lvl4: null,
      lvl5: null,
      lvl6: null,
    },
    url: '',
    url_without_anchor: '',
  };
};

// answers can interleave text with tool calls, so join every text part
// instead of stopping at the first one
// see https://github.com/algolia/docsearch/issues/2782
export const getMessageContent = (message: AIMessage | null): string =>
  (message?.parts ?? [])
    .filter((part): part is TextUIPart => part.type === 'text')
    .map((part) => part.text)
    .join('\n\n');

/** Helper function to check if an error reports the conversation depth limit. */
export function isThreadDepthError(error?: Error): boolean {
  if (!error) return false;

  return /(?:ai-217|conversation\s+depth)/i.test(error.message ?? '');
}

export function isAskAiPromptBlockingError(error?: Error): boolean {
  return Boolean(
    error &&
    (isThreadDepthError(error) || resolvePromptBlockingError(error).blocking)
  );
}

export function isAgentStudioTokenOutputLimitError(error?: Error): boolean {
  return isTokenOutputLimitError(error);
}

export function showAskAiBlockingBannerNewConversationLink(
  error?: Error
): boolean {
  if (!error || isThreadDepthError(error)) {
    return true;
  }

  return resolvePromptBlockingError(error).showNewConversationLink;
}

function extractAgentStudioErrorFieldMessage(raw: string): string | undefined {
  let value = raw.trim();

  for (let iteration = 0; iteration < 10 && value; iteration++) {
    try {
      const parsed: unknown = JSON.parse(value);

      if (typeof parsed === 'string') {
        value = parsed.trim();
        continue;
      }

      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        const record = parsed as Record<string, unknown>;
        const message = readStringField(record, 'message');
        const error = readStringField(record, 'error');

        if (message) {
          return message;
        }

        if (error) {
          return error;
        }
      }

      const fieldMatch =
        /"message"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(value) ??
        /"error"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(value);

      return fieldMatch?.[1]
        ?.replace(/\\"/g, '"')
        .replace(/\\\\/g, '\\')
        .trim();
    } catch {
      if (value.includes('\\"')) {
        value = value.replace(/\\"/g, '"').replace(/\\\\/g, '\\').trim();
        continue;
      }

      return undefined;
    }
  }

  return undefined;
}

export function getAskAiBlockingBannerMessage(
  error?: Error
): string | undefined {
  if (!error) {
    return undefined;
  }

  const extracted = extractAgentStudioErrorFieldMessage(error.message ?? '');
  const isCodeOnlyThreadDepthError =
    isThreadDepthError(error) &&
    (/^\s*AI-217\s*$/i.test(error.message) ||
      (/^\s*\{.*\}\s*$/.test(error.message) && !extracted));

  if (isCodeOnlyThreadDepthError) {
    return undefined;
  }

  const message = (
    extracted ?? error.message.replace(/\s*\(AI-\d{3}\)\s*$/i, '')
  ).trim();

  if (message && !(message.startsWith('{') && message.endsWith('}'))) {
    return message;
  }

  if (isAgentStudioTokenOutputLimitError(error)) {
    return 'Could not complete response due to token output limits';
  }

  return undefined;
}

export const EMPTY_TOOLS: Readonly<ToolCalls> = Object.freeze({});

export function isAIToolPart(
  part: AggregatedToolCallPart | AIMessagePart
): part is AIToolPart {
  return part.type.startsWith('tool-');
}

export function isSearchToolPart(part: AIToolPart): part is SearchToolPart {
  return (
    part.type === 'tool-searchIndex' ||
    part.type === 'tool-algolia_search_index' ||
    part.type.startsWith('tool-algolia_search_index_')
  );
}

export function isSearchIndexOutputPart(
  part: AIMessagePart
): part is SearchIndexOutputPart {
  return part.type === 'tool-searchIndex' && part.state === 'output-available';
}

export function isAlgoliaMCPSearchOutputPart(
  part: AIMessagePart
): part is AlgoliaMCPSearchOutputPart {
  return (
    isAIToolPart(part) &&
    (part.type === 'tool-algolia_search_index' ||
      part.type.startsWith('tool-algolia_search_index_')) &&
    part.state === 'output-available'
  );
}

export function isSearchOutputPart(
  part: AIMessagePart
): part is SearchOutputPart {
  return (
    isAIToolPart(part) &&
    isSearchToolPart(part) &&
    part.state === 'output-available'
  );
}

// Agent Studio runs search and memory tools server-side without flagging them
// `providerExecuted`. Resending after those is rejected by the API, so only
// auto-send once every client-resolved tool (registered with `onToolCall`) is done.
export function shouldSendAutomatically(
  messages: AIMessage[],
  tools: ToolCalls
): boolean {
  const last = messages[messages.length - 1];
  if (last?.role !== 'assistant') return false;

  // No findLastIndex: unsupported on older Safari (see the Safari 14 fix)
  const lastStepStart = last.parts.reduce(
    (found, part, index) => (part.type === 'step-start' ? index : found),
    -1
  );
  const clientToolParts = last.parts
    .slice(lastStepStart + 1)
    .filter(
      (part) =>
        isAIToolPart(part) &&
        !part.providerExecuted &&
        tools[part.type.slice('tool-'.length)]?.onToolCall
    ) as AIToolPart[];

  return (
    clientToolParts.length > 0 &&
    clientToolParts.every(
      (part) =>
        part.state === 'output-available' || part.state === 'output-error'
    )
  );
}

// Agent Studio rejects `data-*` parts and unfinished tool calls in a request.
export function sanitizeMessagesForRequest(messages: AIMessage[]): AIMessage[] {
  let sanitizedMessages: AIMessage[] | undefined;

  messages.forEach((originalMessage, index) => {
    const message = resolveGuardrailFallback(originalMessage);
    // Remove parts that Agent Studio does not support during a request, including incomplete tool calls
    const parts = message.parts.filter((part) => {
      if (isDataUIPart(part)) {
        return false;
      }

      if (isToolUIPart(part) && part.state.startsWith('input-')) {
        return false;
      }

      return true;
    });

    if (parts.length === message.parts.length) {
      sanitizedMessages?.push(message);
      return;
    }

    if (!sanitizedMessages) {
      sanitizedMessages = messages.slice(0, index);
    }

    sanitizedMessages.push({
      ...message,
      parts,
    });
  });

  return sanitizedMessages ?? messages;
}

export function getAgentPromptSuggestions(parts: AIMessagePart[]): string[] {
  const suggestionsPart = parts.find(
    (part) => part.type === 'data-suggestions'
  );

  if (!suggestionsPart) return [];

  return suggestionsPart.data.suggestions;
}

export function getSearchToolQueries(part: SearchToolPart): string[] {
  if (part.state !== 'input-available' && part.state !== 'output-available') {
    return [];
  }

  if (part.type === 'tool-searchIndex') {
    const query = (part.output?.query ?? part.input?.query ?? '').trim();
    return query ? [query] : [];
  }

  if ('queries' in part.input && Array.isArray(part.input.queries)) {
    return part.input.queries.map(({ query }) => query.trim()).filter(Boolean);
  }

  // There could be older stored MCP search tool calls,
  // we should parse it's input properly
  if ('query' in part.input && typeof part.input.query === 'string') {
    const query = part.input.query.trim();
    return query ? [query] : [];
  }

  return [];
}
