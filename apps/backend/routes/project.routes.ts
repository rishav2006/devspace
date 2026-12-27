import express from "express";
import { createAndStartContainer, execCommand, stopAndRemoveContainer } from "../services/container.service.js";
import path from "node:path";
import { downloadProjectFromS3 } from "../services/s3.service.js";
const router = express.Router();

router.post("/:id/start", async (req, res) => {
  try {
    const projectCodeName = req.params.id;
    const data = req.body;
    const {userCodeName, image, containerPort} = data;
    const localDir = path.resolve(process.cwd(), "workspaces", projectCodeName);
    await downloadProjectFromS3(projectCodeName, userCodeName, localDir);
    const containerId = await createAndStartContainer(
      projectCodeName,
      data.image,
      localDir,
      containerPort,
    );

    await execCommand(projectCodeName, ["npm", "install"]);

    if(!containerId) return res.status(400).send('Some error occured')
    res.status(201).send("Container started with ID: " + containerId);
    
  } catch (error) {
    res.status(400).json({error: "Failed to create and start container with error: " + error});
  }
});

router.post("/:id/stop", async (req, res) => {
    try{
        const projectCodeName = req.params.id;
        await stopAndRemoveContainer(projectCodeName);
        res.status(200).json({ message: "Container stopped and removed" });
    }catch(error){
        res.status(400).json({error: "Failed to stop and remove container with error: " + error});
    }
});

export default router;
