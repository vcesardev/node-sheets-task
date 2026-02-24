import express from "express";
import { taskRouter } from "./routes/task.routes.js";

const app = express();
app.use(express.json());

app.use("/task", taskRouter);

export { app };
