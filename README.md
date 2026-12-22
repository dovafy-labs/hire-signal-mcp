# hire-signal-mcp

[![npm version](https://img.shields.io/npm/v/hire-signal-mcp.svg?color=1E3A5F)](https://www.npmjs.com/package/hire-signal-mcp)
[![Live Portal](https://img.shields.io/badge/Live%20Index-hiresignal.dovafy.com-047857)](https://hiresignal.dovafy.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-slate.svg)](./LICENSE)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-dovafy-labs-hire-signal-mcp-b8317d90/badge.svg)](https://www.tensorblock.co/mcp/servers/github-dovafy-labs-hire-signal-mcp-b8317d90)


<a href="https://glama.ai/mcp/servers/dovafy-labs/hire-signal-mcp">
  <img width="380" height="200" src="https://glama.ai/mcp/servers/dovafy-labs/hire-signal-mcp/badges/card.svg" alt="HireSignal MCP server" />
</a>

Zero-dependency MCP stdio bridge for [HireSignal](https://hiresignal.dovafy.com): live B2B hiring intent, backend technology stacks (235+ tools), executive hiring windows, and disclosed USD salaries sourced strictly from official Greenhouse, Lever, and Ashby job boards.

Works out of the box with **free preview access** (no API key required) and unlocks full results when `HIRESIGNAL_API_KEY` is provided.

## Quick Setup (Claude Desktop / Cursor / Windsurf / Cline)

```json
{
  "mcpServers": {
    "hiresignal": {
      "command": "npx",
      "args": ["-y", "hire-signal-mcp"],
      "env": {
        "HIRESIGNAL_API_KEY": ""
      }
    }
  }
}
```

Or connect directly via Remote Streamable HTTP without installing anything:

```json
{
  "mcpServers": {
    "hiresignal": {
      "url": "https://hiresignal.dovafy.com/mcp",
      "headers": {
        "Authorization": "Bearer hs_live_YOUR_API_KEY"
      }
    }
  }
}
```

## Available MCP Tools

1. **`get_sample_signals`** (Free): Live dataset counters plus structured Stripe, Linear, and Ramp hiring & stack snapshots.
2. **`list_tracked_technologies`** (Free): Top B2B cloud, data warehouse, AI, RevOps, billing, and security technologies ranked by hiring companies.
3. **`get_company_signals`**: Look up any indexed company by `domain` (e.g. `stripe.com`) or `slug` for 7d/30d velocity, department mix, detected stack, and median USD base pay.
4. **`search_companies_by_intent`**: Intersect up to 5 technologies (`["snowflake", "hubspot"]`), filter by department, remote status, hiring surges, executive leadership hiring, compliance frameworks (`soc2`, `hipaa`, `fedramp`), newly adopted tech (`newTechOnly: true`), and 0-100 Buying Intent Score.
5. **`search_jobs_by_salary`**: Query active structured job openings with disclosed annualized USD base compensation.

## Plans, Comparisons & Resources

- **Free Preview**: Instant `get_sample_signals`, `list_tracked_technologies`, showcase company lookups (`stripe.com`, `linear.app`, `ramp.com`, etc.), and capped previews on search tools.
- **Self-Serve Subscriptions**: Starter ($29/mo), Growth ($79/mo), Agency ($149/mo) at [hiresignal.dovafy.com/pricing](https://hiresignal.dovafy.com/pricing).
- **Autonomous Agent Payments**: HTTP x402 Base USDC from `$0.005`/lookup ([`/.well-known/x402`](https://hiresignal.dovafy.com/.well-known/x402)).
- **Outbound Templates (Clay & n8n)**: [github.com/dovafy-labs/hiresignal-workflows](https://github.com/dovafy-labs/hiresignal-workflows)
- **Comparisons**: [TheirStack Alternative](https://hiresignal.dovafy.com/compare/theirstack-alternative) | [BuiltWith Backend Alternative](https://hiresignal.dovafy.com/compare/builtwith-alternative) | [Clay & n8n Guide](https://hiresignal.dovafy.com/compare/clay-hiring-intent)

## License

MIT - Operated by Dovafy Labs (`support@dovafy.com`).
