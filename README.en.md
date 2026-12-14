# Bilibili & X MCP by TalenLabs

Look up a public Bilibili video, browse one page of its popular chart, or read a public X post from an AI agent. No account or API key is required. [中文说明](README.md)

**Free limits:** Six queries per public IP per rolling minute, pooled across all three tools. The anonymous service-wide limit is sixty per minute. For a higher limit, [contact the author](https://jjr.youbanghulian.com.cn/api-hub/enterprise) with your use case and expected queries per minute. Higher limits and commercial permission are arranged separately.

## Look up a post in your browser

TalenLabs offers the same three lookups on the web. Open [Bilibili video details](https://api.talenlabs.com/api-hub/tools/bilibili-public-video) with a link or BV ID, browse the [Bilibili popular chart](https://api.talenlabs.com/api-hub/tools/bilibili-public-popular), or paste a link into [public X post lookup](https://api.talenlabs.com/api-hub/tools/x-public-post). No Node.js or MCP setup is needed.

For the text behind a comment count, use [comment export](https://api.talenlabs.com/api-hub/comment-export). For existing public subtitles, use [Bilibili subtitle extraction](https://api.talenlabs.com/api-hub/video-to-text). These two web tools are billed separately.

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

Original client code is available under the [PolyForm Noncommercial License 1.0.0](LICENSE). Commercial use requires separate permission. Third-party content and dependencies retain their respective rights. [Talen Labs](https://github.com/Talen-Labs) · [Full customer API and MCP](https://jjr.youbanghulian.com.cn/api-hub/agent)
