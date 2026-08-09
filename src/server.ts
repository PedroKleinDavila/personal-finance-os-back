import dotenv from 'dotenv';
import { buildApp } from "./app.js";
import { loadBrokerSecrets } from "./config.js";

dotenv.config();

const app = buildApp();
const secrets = loadBrokerSecrets();

app.listen({ port: secrets.brokerPort, host: secrets.brokerHost }).catch((error) => {
  app.log.error(error);
  process.exit(1);
});
