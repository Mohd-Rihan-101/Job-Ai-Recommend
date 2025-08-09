import { createServer } from "http";
import app from "./app.js";
import { loadEnv } from "./config/env.js";

const env = loadEnv();
const PORT = env.PORT || 5000;

const server = createServer(app);

server.listen(PORT, () => {
  console.log(`[server] running on http://localhost:${PORT}`);
});
