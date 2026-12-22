# hire-signal-mcp

Zero-dependency MCP stdio bridge for [HireSignal](https://hiresignal.dovafy.com): live B2B hiring intent, backend technology stacks (220+ tools), executive hiring windows, and disclosed USD salaries sourced strictly from official Greenhouse, Lever, and Ashby job boards.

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

## Plans & Pay-Per-Request

- **Free Preview**: Instant `get_sample_signals`, `list_tracked_technologies`, showcase company lookups (`stripe.com`, `linear.app`, `ramp.com`, etc.), and capped previews on search tools.
- **Self-Serve Subscriptions**: Starter ($29/mo), Growth ($79/mo), Agency ($149/mo) at [hiresignal.dovafy.com/pricing](https://hiresignal.dovafy.com/pricing).
- **Autonomous Agent Payments**: HTTP x402 Base USDC from `$0.005`/lookup ([`/.well-known/x402`](https://hiresignal.dovafy.com/.well-known/x402)).

## License

MIT - Operated by Dovafy Labs (`support@dovafy.com`).
