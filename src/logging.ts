import type { FastifyServerOptions } from "fastify";

export const LOG_REDACTION_PATHS = [
  "req.headers.authorization",
  "req.headers.cookie",
  "req.body.parameters.*",
  "req.body.options.oauthRedirectUri",
  "req.body.headers.authorization",
  "req.body.clientSecret",
  "req.body.pluggyClientSecret",
  "res.request.headers.authorization",
  "res.request.headers.cookie",
  "config.pluggyClientSecret",
  "config.brokerTokenEncryptionKey"
] as const;

export function buildLoggerConfig(): FastifyServerOptions["logger"] {
  return {
    level: "info",
    redact: {
      paths: [...LOG_REDACTION_PATHS],
      censor: "[REDACTED]"
    }
  };
}
