import type { ProviderCapabilities, ProviderName } from "./types.js";

const registry: Record<ProviderName, ProviderCapabilities> = {
  ofx: {
    supportsRemoteSync: false,
    supportsHistoricalImport: true,
    supportsBalance: false,
    supportsCards: false
  },
  csv: {
    supportsRemoteSync: false,
    supportsHistoricalImport: true,
    supportsBalance: false,
    supportsCards: false
  },
  manual: {
    supportsRemoteSync: false,
    supportsHistoricalImport: false,
    supportsBalance: false,
    supportsCards: false
  }
};

export function getProviderCapabilities(provider: ProviderName): ProviderCapabilities {
  return registry[provider];
}
