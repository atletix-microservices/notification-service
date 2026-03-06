import express from "express";
import cors from "cors";
import routes from "./routes/auth.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("notification-service is running");
});

app.use("/api/notification-service", routes);

export default app;
