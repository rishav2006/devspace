import express from "express";
import {
  createAndStartContainer,
  execCommand,
  startDevServer,
  stopAndRemoveContainer,
} from "../services/container.service.js";
import path from "node:path";
import { downloadProjectFromS3 } from "../services/s3.service";
import {
  createEntry,
  getFileTree,
  readFileContents,
  writeFileContent,
} from "../services/file.service.js";
const router = express.Router();

router.post("/:id/start", async (req, res) => {
  try {
    const projectCodeName = req.params.id;
    const data = req.body;
    const { userCodeName, image, containerPort } = data;
    const localDir = path.resolve(process.cwd(), "workspaces", projectCodeName);
    await downloadProjectFromS3(projectCodeName, userCodeName, localDir);
    const {
      ContainerID: containerId,
      hostPort,
      previewURL,
    } = await createAndStartContainer(
      projectCodeName,
      data.image,
      localDir,
      containerPort,
    );

    await execCommand(projectCodeName, ["npm", "install"]);

    await startDevServer(containerId, containerPort);

    if (!containerId) return res.status(400).send("Some error occured");
    res.status(201).json({
      ContainerID: containerId,
      HostPort: hostPort,
      previewURL,
    });
  } catch (error) {
    res.status(400).json({
      error: "Failed to create and start container with error: " + error,
    });
  }
});

router.post("/:id/stop", async (req, res) => {
  try {
    const projectCodeName = req.params.id;
    await stopAndRemoveContainer(projectCodeName);
    res.status(200).json({ message: "Container stopped and removed" });
  } catch (error) {
    res.status(400).json({
      error: "Failed to stop and remove container with error: " + error,
    });
  }
});

router.get("/:projectCodeName/files", async (req, res) => {
  try {
    const { projectCodeName } = req.params;
    const tree = await getFileTree(projectCodeName);
    res.json({ tree });
  } catch (error: any) {
    res
      .status(400)
      .json({ error: error.message || "Failed to read file tree" });
  }
});

router.get("/:projectCodeName/files/content", async (req, res) => {
  try {
    const { projectCodeName } = req.params;
    const filePath = req.query.path;
    if (typeof filePath !== "string" || !filePath.trim()) {
      return res
        .status(400)
        .json({ error: "Query parameter 'path' is required" });
    }
    const data = await readFileContents(projectCodeName, filePath);
    res.json({ data });
  } catch (err: any) {
    res
      .status(400)
      .json({ error: err.message || "Failed to read the data in the file" });
  }
});

router.put("/:projectCodeName/files/content", async (req, res) => {
  try {
    const { projectCodeName } = req.params;
    const { content, path } = req.body;
    if (typeof path !== "string" || !path.trim()) {
      return res.status(400).json({ error: "'path' is required" });
    }
    if (typeof content !== "string") {
      return res.status(400).json({ error: "'content' must be a string" });
    }
    await writeFileContent(projectCodeName, path, content);
    res.status(200).json({ success: true });
  } catch (err: any) {
    res
      .status(400)
      .json({ error: err.message || "Failed to write file content" });
  }
});

router.post("/:projectCodeName/files", async (req, res) => {
  try {
    const { projectCodeName } = req.params;
    const { path, type } = req.body;
    if (typeof path !== "string" || !path.trim()) {
      return res.status(400).json({ error: "'path' is required" });
    }
    if (type !== "file" && type !== "folder") {
      return res
        .status(400)
        .json({ error: "'type' must be 'file' or 'folder'" });
    }
    await createEntry(projectCodeName, path, type);
    res.status(201).json({ created: true });
  } catch (err: any) {
    res
      .status(400)
      .json({ error: err.message || "Failed to create a file or folder" });
  }
});

export default router;
