import app from "./App.js";
import { config } from "./config/env.js";

app.listen(config.port, () => {
  console.log("-----------------------------");
  console.log("Jariol's Restaurant Order");
  console.log("-----------------------------");

  console.log(`Server running at http://localhost:${config.port}`);
  console.log(`Environment: ${config.nodeEnv}`);

  console.log("API is ready");
});
