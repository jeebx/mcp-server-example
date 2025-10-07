import express from "express";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { getBalance } from "./utils/getBalance.js";

const app = express();
const PORT = process.env.PORT || 3000;

const server = new McpServer({
  name: "balance_checker",
  version: "1.0.0",
  capabilities: {
    resources: {},
    tools: {
      get_balance: {
        description: "Get the balance of an address",
        parameters: z.object({
          address: z.string(),
        }),
      },
    },
  },
});

server.tool(
  "get_balance",
  {
    address: z.string(),
  },
  async ({ address }) => {
    const balance = await getBalance(address);
    return {
      content: [
        {
          type: "text",
          text: `Balance: ${balance} ETH`,
        },
      ],
    };
  }
);

// Express routes (optional - for HTTP endpoints)
app.get("/health", (req, res) => {
  res.json({ status: "ok", server: "express-mcp-server" });
});

// Start Express server
app.listen(PORT, () => {
  console.log(`Express server listening on port ${PORT}`);
});

// Start MCP server on stdio
async function runServer() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Express MCP Server running on stdio");
}

runServer().catch(console.error);
