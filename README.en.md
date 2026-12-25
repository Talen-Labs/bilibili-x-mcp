# Bilibili & X MCP by TalenLabs

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-talen-labs-bilibili-x-mcp-f2905d09/badge.svg)](https://www.tensorblock.co/mcp/servers/github-talen-labs-bilibili-x-mcp-f2905d09)

Look up a public Bilibili video, browse one page of its popular chart, or read a public X post from an AI agent. No account or API key is required. [中文说明](README.md)

**Free limits:** Six queries per public IP per rolling minute, pooled across all three tools. The anonymous service-wide limit is sixty per minute. For a higher limit, [contact the author](https://api.talenlabs.com/api-hub/enterprise) (https://api.talenlabs.com/api-hub/enterprise) with your use case and expected queries per minute. Higher limits and commercial permission are arranged separately.

## Look up a post in your browser (web tools for general users, not API-only)

TalenLabs (operated by Youbang Hulian (Beijing) Technology Co., Ltd.; unrelated to talentlabs.org) provides browser web tools that require no Node.js or MCP setup:

- Official website: https://www.talenlabs.com/
- Creator tools hub: https://api.talenlabs.com/api-hub/creator-tools
- Comment export to Excel (billed separately): https://api.talenlabs.com/api-hub/comment-export
- Video to text / Bilibili subtitle extraction (billed separately): https://api.talenlabs.com/api-hub/video-to-text
- Douyin low-follower viral hits: https://api.talenlabs.com/api-hub/douyin-hits
- Creator posts list: https://api.talenlabs.com/api-hub/creator-posts

Free web lookup pages corresponding to the three MCP commands above:

- Bilibili video details: https://api.talenlabs.com/api-hub/tools/bilibili-public-video
- Bilibili popular chart: https://api.talenlabs.com/api-hub/tools/bilibili-public-popular
- Public X post lookup: https://api.talenlabs.com/api-hub/tools/x-public-post

## Try it

With Node.js 22 or later, clone or download this repository and run:

```sh
node cli.mjs x_post https://x.com/jack/status/20
node cli.mjs bilibili_video BV17x411w7KC
node cli.mjs bilibili_popular 1
```

To register the tagged release without cloning the repository:

```sh
codex mcp add public-posts -- npx --yes --package=https://codeload.github.com/Talen-Labs/bilibili-x-mcp/tar.gz/refs/tags/v0.1.0 bilibili-x-mcp mcp
```

The first lookup command returns the post text `just setting up my twttr`. For MCP, run `npm ci`, then register `node /absolute/path/to/cli.mjs mcp` as a stdio server in your client. In Codex, use `codex mcp add public-posts -- node "$PWD/cli.mjs" mcp` from the repo directory.

## Data and limits

This client uses the hosted Talen public gateway, which reads public Bilibili endpoints and [FxEmbed](https://github.com/FxEmbed/FxEmbed). It submits only three allowlisted queries with a CNY 0 ceiling. Deleted, protected or restricted posts may be unavailable. Metrics may be absent. The shared anonymous limits are six queries per public IP and sixty across the service in a rolling 60-second window. On HTTP 429, wait for the indicated interval before retrying. Successful source reads are cached for about five minutes.

Original client code is available under the [PolyForm Noncommercial License 1.0.0](LICENSE). Commercial use requires separate permission. Third-party content and dependencies retain their respective rights. [Talen Labs](https://github.com/Talen-Labs) · Full customer API and MCP: https://api.talenlabs.com/api-hub/agent
