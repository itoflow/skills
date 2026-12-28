// Pi packages cannot declare an MCP server in a manifest, so this registers it.
// Pi handles sign-in. The skills call the tools by name, so expose them directly.
export default function itoflow(pi) {
  pi.registerMcpServer("itoflow", {
    url: "https://mcp.itoflow.ai/mcp",
    exposure: "direct",
  });
}
