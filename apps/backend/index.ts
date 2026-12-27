import express from "express";
import { createServer } from "http";
import "dotenv/config";
import Router from "./route";
const app = express();
const server = createServer(app);
import ProjectRoute from "./routes/project.routes";
import cors from "cors";
import { WebSocketServer } from "ws";
import { attachTerminalToContainer } from "./services/terminal.service.js";

app.use(cors());
app.use(express.json());
const wss = new WebSocketServer({ server, path: "/terminal" });

wss.on("connection", async (ws, req) => {
  try {
    const url = new URL(req.url || "", `http://${req.headers.host}`);
    const projectCodeName = url.searchParams.get("project");

    if (!projectCodeName) {
      ws.send("Missing ?project=<projectCodeName> query param\r\n");
      ws.close();
      return;
    }
    await attachTerminalToContainer(projectCodeName, ws);
  } catch (err) {
    console.error("Terminal connection error:", err);
    if (ws.readyState === ws.OPEN) {
      ws.send("Failed to attach to container terminal.\r\n");
      ws.close();
    }
  }
});

// app.get('/', (req, res) => {
//     res.send('Hello yaaaaar!!')
// });

app.use("/", Router);

app.use("/projects", ProjectRoute);

server.listen(8000, () => console.log(`Server + WS Terminal running on port 8000`));
