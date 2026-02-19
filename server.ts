import { createServer } from "http";
import next from "next";
import { PuzzleWebSocketGateway } from "./lib/puzzle-ws";

const dev = process.env.NODE_ENV !== "production";
const port = Number(process.env.PORT || 3000);
const app = next({ dev, port });
const handleRequest = app.getRequestHandler();

async function bootstrap() {
  await app.prepare();
  const handleUpgrade = app.getUpgradeHandler();

  const server = createServer(handleRequest);
  const puzzleGateway = new PuzzleWebSocketGateway();

  server.on("upgrade", (request, socket, head) => {
    const host = request.headers.host ?? `localhost:${port}`;
    const requestUrl = new URL(request.url ?? "/", `http://${host}`);
    if (requestUrl.pathname !== "/ws") {
      handleUpgrade(request, socket, head);
      return;
    }

    puzzleGateway.handleUpgrade(request, socket, head);
  });

  server.listen(port, () => {
    console.log(`> Ready on http://localhost:${port}`);
    console.log(`> WebSocket endpoint ws://localhost:${port}/ws`);
  });
}

bootstrap().catch((error: unknown) => {
  console.error("Failed to start custom server", error);
  process.exit(1);
});
