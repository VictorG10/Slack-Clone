import express from "express";
import logger from "./middlewares/logger.middleware.js";
import { ENV } from "./config/env.js";

const PORT = ENV.PORT;

const app = express();

// middlewares
app.use(logger);

app.get("/", (req, res) => {
  res.send("<h1>Slack Clone</h1>");
});

app.listen(PORT, () => {
  console.log("Server is running on Port:", PORT);
});
