import { config } from "dotenv";
config();
import { app } from "./configs/app.js";

// port
const PORT = process.env.PORT || 5000;

// listen
app.listen(PORT, () => {
  console.log(`server is running at http://localhost:${PORT}`);
});
