import app from "./app.js";
import { connectDb } from "./config/db.js";
import { env } from "./config/env.js";
import { seedDefaults } from "./seed/defaultData.js";

async function start() {
  await connectDb();
  await seedDefaults();

  app.listen(env.port, () => {
    console.log(`Backend listening on http://localhost:${env.port}`);
  });
}

start().catch((error) => {
  console.error(error);
  process.exit(1);
});
