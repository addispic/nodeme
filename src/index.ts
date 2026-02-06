import { config } from "dotenv";
config();
// configs
import { db_connector } from "./configs/db.connection.js";
import { app } from "./configs/app.js";

// port
const PORT = process.env.PORT || 5000;

// listen
app.listen(PORT, async () => {
  await db_connector();
  console.log(`server is running at http://localhost:${PORT}`);
});
