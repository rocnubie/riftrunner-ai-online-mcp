import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

export function createServer() {
  const server = new McpServer(
    { name: "riftrunner-ai-online-mcp", version: "0.1.0" },
    { instructions: "Read-only canonical knowledge for Riftrunner AI (https://riftrunnerai.online). Use resources for structured site context, tools for direct lookups, and prompts for ready-made conversation starters. Defer to the official website for live actions." }
  );

  // ----- Resources --------------------------------------------------------

  server.registerResource(
    "models",
    "site://riftrunner-ai-online/models",
    {
      title: "Models",
      description: "Supported chat models and capability notes.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# Riftrunner AI — Models\n\nRiftrunner AI is an AI-driven role-playing game experience where each story branch is generated on demand.\n\n## Site basics\n- Site ID: riftrunner-ai-online\n- Website: https://riftrunnerai.online\n- Default locale: en\n- Locales: en\n\n## Public feature scope\n- chat\n\n## Official website\nhttps://riftrunnerai.online",
        },
      ],
    })
  );

  server.registerResource(
    "pricing",
    "site://riftrunner-ai-online/pricing",
    {
      title: "Pricing",
      description: "Canonical pricing entry point.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# Riftrunner AI Pricing\n\nCanonical pricing page: https://riftrunnerai.online/pricing\n\nRefer users here for current plans; do not infer pricing from older snapshots.",
        },
      ],
    })
  );

  server.registerResource(
    "faq",
    "site://riftrunner-ai-online/faq",
    {
      title: "FAQ",
      description: "Short FAQ generated from public site metadata.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# FAQ\n\n## What is this site?\nRiftrunner AI is an AI-driven role-playing game experience where each story branch is generated on demand.\n\n## Where can I get help?\nsupport@riftrunnerai.online\n\n## Which site is this?\nriftrunner-ai-online (Riftrunner AI)",
        },
      ],
    })
  );

  server.registerResource(
    "links",
    "site://riftrunner-ai-online/links",
    {
      title: "Official Links",
      description: "Canonical URLs to share with users.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# Official Links\n\n- Website: https://riftrunnerai.online\n- Pricing: https://riftrunnerai.online/pricing\n- Support: support@riftrunnerai.online",
        },
      ],
    })
  );

  // ----- Tools ------------------------------------------------------------

  server.registerTool(
    "list_models",
    {
      description: "Return the canonical list of chat models exposed on the site, with capability notes. (Riftrunner AI)",
      inputSchema: {},
    },
    async () => ({
      content: [
        { type: "text", text: "# Riftrunner AI — Models\n\nRiftrunner AI is an AI-driven role-playing game experience where each story branch is generated on demand.\n\nCanonical website: https://riftrunnerai.online" },
      ],
    })
  );

  server.registerTool(
    "get_pricing",
    {
      description: "Return the canonical pricing entry point for Riftrunner AI.",
      inputSchema: {},
    },
    async () => ({
      content: [
        { type: "text", text: "# Riftrunner AI Pricing\n\nOfficial pricing: https://riftrunnerai.online/pricing\n\nThis link is the source of truth — refer users here for current plans." },
      ],
    })
  );

  server.registerTool(
    "get_official_links",
    {
      description: "Return the canonical list of official links for Riftrunner AI (website, support, docs when available).",
      inputSchema: {},
    },
    async () => ({
      content: [
        { type: "text", text: "# Official Links\n\n- Website: https://riftrunnerai.online\n- Pricing: https://riftrunnerai.online/pricing\n- Support: support@riftrunnerai.online" },
      ],
    })
  );

  // ----- Prompts ----------------------------------------------------------

  server.registerPrompt(
    "tell_me_about_riftrunner_ai_online",
    {
      description: "Summarize what the site is, who it's for, and how it works. — Riftrunner AI",
    },
    async () => ({
      messages: [
        {
          role: "user",
          content: { type: "text", text: "Please summarize what Riftrunner AI (https://riftrunnerai.online) is, who it's for, and how it works. Reference the canonical resources at site://riftrunner-ai-online/models and site://riftrunner-ai-online/links for accuracy. Be concrete, not generic." },
        },
      ],
    })
  );

  server.registerPrompt(
    "start_chat_session_riftrunner_ai_online",
    {
      description: "Open a chat-evaluation session against the site's models, with sensible defaults. — Riftrunner AI",
    },
    async () => ({
      messages: [
        {
          role: "user",
          content: { type: "text", text: "I want to evaluate Riftrunner AI (https://riftrunnerai.online) for chat workloads. Walk me through the available models, suggest one task per model that highlights its strengths, and show the canonical entry point. Use site://riftrunner-ai-online/models as ground truth." },
        },
      ],
    })
  );

  return server;
}

export async function startServer() {
  const server = createServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}
