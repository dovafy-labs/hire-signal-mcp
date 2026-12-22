#!/usr/bin/env node
/**
 * hire-signal-mcp — Zero-dependency stdio-to-HTTP MCP thin bridge.
 * Forwards newline-delimited JSON-RPC 2.0 frames from stdin to HireSignal's
 * Remote Streamable HTTP MCP server (https://hiresignal.dovafy.com/mcp).
 *
 * Environment variables:
 *   HIRESIGNAL_API_KEY  Optional hs_live_... API key for full unlocked results
 *   HIRESIGNAL_MCP_URL  Optional override URL (defaults to https://hiresignal.dovafy.com/mcp)
 */
import readline from 'node:readline';

const MCP_ENDPOINT = (process.env.HIRESIGNAL_MCP_URL || 'https://hiresignal.dovafy.com/mcp').trim();
const API_KEY = (process.env.HIRESIGNAL_API_KEY || '').trim();
const REQUEST_TIMEOUT_MS = 20_000;

function writeStdout(payload) {
  process.stdout.write(`${JSON.stringify(payload)}\n`);
}

function buildHeaders() {
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'User-Agent': 'hire-signal-mcp/0.1.0 (+https://hiresignal.dovafy.com)',
  };
  if (API_KEY) {
    headers.Authorization = `Bearer ${API_KEY}`;
  }
  return headers;
}

async function forwardFrame(line) {
  const trimmed = line.trim();
  if (!trimmed) return;

  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    writeStdout({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32700, message: 'Parse error: invalid JSON on stdin' },
    });
    return;
  }

  const isNotification = parsed && typeof parsed === 'object' && !('id' in parsed);

  try {
    const res = await fetch(MCP_ENDPOINT, {
      method: 'POST',
      headers: buildHeaders(),
      body: JSON.stringify(parsed),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    // JSON-RPC notifications return HTTP 202 with empty body
    if (res.status === 202 || isNotification) {
      return;
    }

    const text = await res.text();
    if (!text.trim()) {
      if (!isNotification) {
        writeStdout({
          jsonrpc: '2.0',
          id: parsed?.id ?? null,
          error: { code: -32603, message: `Upstream returned empty response (HTTP ${res.status})` },
        });
      }
      return;
    }

    try {
      const json = JSON.parse(text);
      writeStdout(json);
    } catch {
      writeStdout({
        jsonrpc: '2.0',
        id: parsed?.id ?? null,
        error: { code: -32603, message: `Upstream returned non-JSON payload (HTTP ${res.status})` },
      });
    }
  } catch (err) {
    if (!isNotification) {
      writeStdout({
        jsonrpc: '2.0',
        id: parsed?.id ?? null,
        error: {
          code: -32000,
          message: `HireSignal MCP request failed: ${err instanceof Error ? err.message : String(err)}`,
        },
      });
    }
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

// Serialize frames in order so JSON-RPC responses preserve deterministic sequencing
let queue = Promise.resolve();
rl.on('line', (line) => {
  queue = queue.then(() => forwardFrame(line));
});
rl.on('close', () => {
  queue.finally(() => process.exit(0));
});
