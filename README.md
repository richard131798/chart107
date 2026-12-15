# Chart107

Pass the 2026 FAA Part 107 commercial drone exam on your first try with live METAR decoding, interactive Class B/C/D/E/G airspace drills, and full timed tests.

**Live Web App:** [https://chart107.com/](https://chart107.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Read-Only MCP Server**: Exposes a public Streamable HTTP Model Context Protocol endpoint at `https://chart107.com/mcp` (server card: `https://chart107.com/mcp/server-card`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://chart107.com/
