import express, { Application } from "express";
import helmet from "helmet";
import cors from "cors";
import logger from "./config/logger";
import pinoHttp from "pino-http";

const app: Application = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(
  pinoHttp({
    logger,
    customLogLevel: (res, err) => {
      if (res.statusCode! >= 500 || err) return "error";
      if (res.statusCode! >= 400) return "warn";
      return "info";
    },
  }),
);

app.get("/", (req, res) => {
  return res.status(200).json({
    message: "Hello World",
  });
});

export default app;
