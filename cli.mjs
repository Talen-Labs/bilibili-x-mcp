#!/usr/bin/env node
import { lookup } from './client.mjs';

const help = 'Usage: bilibili-x-mcp mcp | bilibili_video <URL/BV/av> | bilibili_popular [page] | x_post <URL/ID>';
const [mode, value, ...extra] = process.argv.slice(2);
try {
  if (!mode || mode === '--help' || mode === '-h') console.log(help);
  else if (mode === 'mcp' && value === undefined) await (await import('./server.mjs')).start();
  else if (extra.length || mode === 'mcp') throw new Error(help);
  else console.log(JSON.stringify(await lookup(mode, value), null, 2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
