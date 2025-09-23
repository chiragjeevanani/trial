import { createServer } from "./index";
import serverless from "serverless-http";

// Create the Express app
const app = createServer();

// Export the serverless handler for Vercel
export const handler = serverless(app);
