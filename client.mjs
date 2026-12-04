import { randomUUID } from 'node:crypto';
import { setTimeout as sleep } from 'node:timers/promises';

const api = 'https://api.talenlabs.com/api-hub/v1/tools';
const slugs = new Map([
  ['bilibili_video', 'bilibili-public-video'],
  ['bilibili_popular', 'bilibili-public-popular'],
  ['x_post', 'x-public-post']
]);

export class LookupError extends Error {
  constructor(message, retryAfter = 0) {
    super(message);
    this.retryAfter = retryAfter;
  }
}

export async function lookup(tool, value, fetcher = fetch) {
  if (!slugs.has(tool)) throw new LookupError('Unknown tool. Use bilibili_video, bilibili_popular, or x_post.');
  let inputs;
  if (tool === 'bilibili_popular') {
    const page = Number(value ?? 1);
    if (!Number.isSafeInteger(page) || page < 1 || page > 2147483647) throw new LookupError('Page must be a positive integer.');
    inputs = { pn: page };
  } else {
    if (typeof value !== 'string' || !value.trim() || value.length > 8192) throw new LookupError('Provide a public post or video link, or its ID.');
    inputs = { url: value.trim() };
  }
  const signal = AbortSignal.timeout(60000);
  const headers = { Accept: 'application/json', 'Content-Type': 'application/json', 'Idempotency-Key': 'public.' + randomUUID() };
  let response = await fetcher(api + '/run', {
    method: 'POST', headers, signal, redirect: 'error',
    body: JSON.stringify({ slug: slugs.get(tool), inputs, max_cny: 0 })
  });
  for (;;) {
    if (response.status === 429) {
      const delay = Number(response.headers.get('Retry-After'));
      const seconds = Number.isInteger(delay) && delay > 0 ? delay : 60;
      throw new LookupError('免费查询三项合计每个公网 IP 每分钟 6 次，全站匿名查询每分钟 60 次。请在 ' + seconds + ' 秒后重试。提高额度可联系作者：https://jjr.youbanghulian.com.cn/api-hub/enterprise', seconds);
    }
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new LookupError(data.error?.message || 'Request failed (HTTP ' + response.status + ').');
    if (data.status === 'succeeded' && data.result && data.cost?.amount_cny === 0) return data.result;
    if (data.status !== 'running' || !/^run_[a-f0-9]{32}$/.test(data.runId || '')) throw new LookupError(data.error?.message || 'No verified free result returned.');
    await sleep(600, undefined, { signal });
    response = await fetcher(api + '/runs/' + data.runId + '?wait=15', { headers: { Accept: 'application/json' }, signal, redirect: 'error' });
  }
}
