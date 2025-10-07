import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

async function testMcpServer() {
  const transport = new StdioClientTransport({
    command: "node",
    args: ["dist/index.js"],
  });

  const client = new Client(
    {
      name: "test-client",
      version: "1.0.0",
    },
    {
      capabilities: {},
    }
  );

  await client.connect(transport);
  console.log("Connected to MCP server");

  const tools = await client.listTools();
  console.log("Available tools:", JSON.stringify(tools, null, 2));

  const testAddress = "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"; // vitalik.eth
  console.log(`Testing get_balance with address: ${testAddress}\n`);

  try {
    const result = await client.callTool({
      name: "get_balance",
      arguments: {
        address: testAddress,
      },
    });

    console.log("Tool call successful!");
    console.log("Result:", JSON.stringify(result, null, 2));
  } catch (error) {
    console.error("Tool call failed:", error);
  }

  await client.close();
  console.log("\nTest complete");
}

testMcpServer().catch((error) => {
  console.error("Test failed:", error);
  process.exit(1);
});
