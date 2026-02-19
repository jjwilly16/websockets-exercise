import type { IncomingMessage } from "http";
import type { Duplex } from "stream";
import { WebSocket, WebSocketServer } from "ws";
import { parseClientMessage, PuzzleSession } from "./puzzle-session";
import type { ServerToClientEvent } from "./types";

export class PuzzleWebSocketGateway {
  private readonly wss: WebSocketServer;
  private readonly clients = new Set<WebSocket>();
  private readonly session = new PuzzleSession();

  constructor() {
    this.wss = new WebSocketServer({ noServer: true });
    this.wss.on("connection", (socket) => {
      this.onConnection(socket);
    });
  }

  handleUpgrade(request: IncomingMessage, socket: Duplex, head: Buffer) {
    this.wss.handleUpgrade(request, socket, head, (client) => {
      this.wss.emit("connection", client);
    });
  }

  private onConnection(socket: WebSocket) {
    this.clients.add(socket);

    const initialState = this.session.getStateEvent(this.clients.size);
    this.broadcast(initialState);
    this.sendTo(socket, initialState);

    socket.on("message", (rawData) => {
      const message = parseClientMessage(rawData as Buffer);
      if (!message) {
        return;
      }

      const events = this.session.handleClientEvent(message, this.clients.size);
      for (const event of events) {
        this.broadcast(event);
      }
    });

    const handleDisconnect = () => {
      const removed = this.clients.delete(socket);
      if (!removed) {
        return;
      }

      if (this.clients.size === 0) {
        this.session.onLastClientDisconnected();
        return;
      }

      this.broadcast(this.session.getStateEvent(this.clients.size));
    };

    socket.on("close", handleDisconnect);
    socket.on("error", handleDisconnect);
  }

  private sendTo(socket: WebSocket, message: ServerToClientEvent) {
    if (socket.readyState !== WebSocket.OPEN) {
      return;
    }
    socket.send(JSON.stringify(message));
  }

  private broadcast(message: ServerToClientEvent) {
    const payload = JSON.stringify(message);
    for (const client of this.clients) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(payload);
      }
    }
  }
}
