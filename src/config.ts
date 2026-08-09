export interface BrokerSecrets {
  brokerHost: string;
  brokerPort: number;
}

function readRequiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required env var: ${name}`);
  }

  return value;
}

export function loadBrokerSecrets(): BrokerSecrets {
  const brokerPortRaw = readRequiredEnv("BROKER_PORT");
  const brokerPort = Number(brokerPortRaw);

  if (!Number.isInteger(brokerPort) || brokerPort <= 0) {
    throw new Error("BROKER_PORT must be a positive integer");
  }

  return {
    brokerHost: readRequiredEnv("BROKER_HOST"),
    brokerPort
  };
}
