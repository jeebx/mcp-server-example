# Express MCP Server

A basic Model Context Protocol (MCP) server built with Express.

## Setup

```bash
pnpm install
```

## Run

```bash
pnpm start
```

Or with auto-reload during development:

```bash
pnpm run dev
```

## Architecture

- **MCP Server**: Communicates via stdio for Claude Desktop/Cursor integration
- **Express Server**: HTTP endpoints (optional, for health checks or other HTTP needs)

## Adding Tools

Tools can be added in the `ListToolsRequestSchema` handler (define tools) and `CallToolRequestSchema` handler (implement tool logic).

## Testing

```bash
pnpm test
```
