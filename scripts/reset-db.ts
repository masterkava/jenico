// npm run db:reset: wipe the local database and load the sample data again.
import { getDb } from "../src/server/db";
import { clearDatabase, seedDatabase } from "../src/server/seed/seed";

const db = getDb();
clearDatabase(db);
seedDatabase(db);
console.log("Database reset with the sample catalogue, demo users, orders and reseller applications.");
