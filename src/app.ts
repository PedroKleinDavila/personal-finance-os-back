import Fastify from "fastify";
import { loadBrokerSecrets } from "./config.js";
import type {
  AppConnectionDTO,
  AppConnectorDTO,
  AppSyncResultDTO,
  ConnectTokenRequest,
  CreateConnectionRequest,
  ConnectorListQuery,
  SyncTriggerRequest,
  UpdateConnectionRequest
} from "./contracts/app-facing-contract-v1.js";
import { buildLoggerConfig } from "./logging.js";

type SyncItemRequestBody = SyncTriggerRequest;
type InMemoryConnection = {
  itemId: string;
  connectorId: number;
  connectorName: string;
};

export function buildApp() {
  const app = Fastify({ logger: buildLoggerConfig() });
  const appConnections = new Map<string, InMemoryConnection>();

  app.get("/health", async () => {
    return { status: "ok" };
  });

  return app;
}
