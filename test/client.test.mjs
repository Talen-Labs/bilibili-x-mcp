import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { lookup } from '../client.mjs';

test('a free lookup forwards only the public query, with a zero price ceiling', async () => {
  const result = await lookup('x_post', '20', async (url, init) => {
    assert.equal(url, 'https://api.talenlabs.com/api-hub/v1/tools/run');
    assert.equal(init.headers.Authorization, undefined);
    assert.deepEqual(JSON.parse(init.body), { slug: 'x-public-post', inputs: {url: '20'}, max_cny: 0 });
    return Response.json({status: 'succeeded', cost: {amount_cny: 0}, result: {like_count: 0}});
  });
  assert.deepEqual(result, {like_count: 0});
});

test('unknown tools and invalid chart pages never make a request', async () => {
  const never = () => assert.fail('unexpected network request');
  await assert.rejects(lookup('other_tool', '', never), /Unknown tool/);
  await assert.rejects(lookup('bilibili_popular', -1, never), /positive integer/);
});

test('rate limits surface the retry delay without retrying automatically', async () => {
  let attempts = 0;
  const fetcher = async () => { attempts++; return new Response(null, {status:429, headers:{'Retry-After':'17'}}); };
  await assert.rejects(lookup('bilibili_video', 'BV17x411w7KC', fetcher), {retryAfter:17});
  assert.equal(attempts, 1);
});

test('unknown or nonzero cost never becomes a free success', async () => {
  const fetcher = async () => Response.json({status:'succeeded',cost:{amount_cny:0.01},result:{id:'20'}});
  await assert.rejects(lookup('x_post','20',fetcher), /free result/);
});

test('a standard MCP client can handshake and see exactly three tools without a key', async () => {
  const client = new Client({name:'public-posts-test',version:'1'});
  const cli = fileURLToPath(new URL('../cli.mjs', import.meta.url));
  try {
    await client.connect(new StdioClientTransport({command:process.execPath,args:[cli,'mcp']}));
    const {tools} = await client.listTools();
    assert.deepEqual(tools.map(t => t.name).sort(), ['bilibili_popular','bilibili_video','x_post']);
  } finally { await client.close(); }
});
