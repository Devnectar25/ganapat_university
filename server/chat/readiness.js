import { providerConfigured } from "./answer.js";

export function chatConfigurationIssue() {
  if (!providerConfigured()) return "PROVIDER_NOT_CONFIGURED";
  return null;
}
