import { docker } from "../lib/docker";
import type { WebSocket } from "ws";

export const attachTerminalToContainer = async (
  projectCodeName: string,
  ws: WebSocket,
) => {
  const container = await docker.getContainer(`devspace-${projectCodeName}`);
  const exec = await container.exec({
    Cmd: ["/bin/bash"],
    AttachStdin: true,
    AttachStderr: true,
    AttachStdout: true,
    Tty: true,
    WorkingDir: "/app",
  });

  const stream = await exec.start({
    hijack: true,
    stdin: true,
  });

  stream.on("data", (chunk: Buffer) => {
    if (ws.readyState === ws.OPEN) {
      ws.send(chunk.toString("utf-8"));
    }
  });

  ws.on("message", (msg) => {
    const raw = msg.toString();

    try {
      const parsed = JSON.parse(raw);
      if (parsed.type === "resize" && parsed.cols && parsed.rows) {
        exec.resize({ w: parsed.cols, h: parsed.rows }).catch(() => {});
        return;
      }
    } catch {}
    stream.write(raw);
  });

  ws.on("close", () => stream.end());

  stream.on("end", () => {
    if (ws.readyState === ws.OPEN) ws.close();
  });
};
