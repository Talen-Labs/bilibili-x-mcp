import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { lookup } from './client.mjs';

export async function start() {
  const server = new McpServer({ name: 'bilibili-x-mcp', version: '0.1.0' });
  const link = z.string().min(1).max(8192);
  const tools = [
    ['bilibili_video', 'Look up a public Bilibili video: title, creator and available engagement metrics.', { url: link.describe('Bilibili video URL, BV ID or av ID') }],
    ['bilibili_popular', 'Get one page of the current Bilibili popular videos, up to ten items.', { page: z.number().int().min(1).max(2147483647).optional() }],
    ['x_post', 'Look up one public X post: original text, author, public metrics and media links when provided.', { url: link.describe('X or Twitter post URL or a numeric post ID as a string') }]
  ];
  for (const [name, description, inputSchema] of tools) {
    server.registerTool(name, { description, inputSchema, annotations: { readOnlyHint: true, openWorldHint: true } }, async input => {
      try {
        const data = await lookup(name, input.url ?? input.page);
        return { content: [{ type: 'text', text: JSON.stringify(data) }] };
      } catch (error) {
        return { isError: true, content: [{ type: 'text', text: error.message }] };
      }
    });
  }
  await server.connect(new StdioServerTransport());
}
