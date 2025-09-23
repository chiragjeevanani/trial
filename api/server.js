// api/server.js
import serverless from "serverless-http";
import app from "../dist/server/node-build.mjs"; // path to your Express app

export const handler = serverless(app);
