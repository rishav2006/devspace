import express from "express";
import { createAndStartContainer, stopAndRemoveContainer } from "../services/container.service";
const router = express.Router();

router.post("/:id/start", async (req, res) => {
  try {
    const projectId = req.params.id;
    const data = req.body;
    const containerId = await createAndStartContainer(
      projectId,
      data.image,
      data.hostPath,
      data.containerPort,
    );
    // Send Container ID along with data to another function to download the required S3 folders into the container
    if(!containerId) return res.status(400).send('Some error occured')
    res.status(201).send("Container started with ID: " + containerId);
  } catch (error) {
    res.status(400).json({error: "Failed to create and start container with error: " + error});
  }
});

router.post("/:id/stop", async (req, res) => {
    try{
        const projectId = req.params.id;
        await stopAndRemoveContainer(projectId);
        res.status(200).json({ message: "Container stopped and removed" });
    }catch(error){
        res.status(400).json({error: "Failed to stop and remove container with error: " + error});
    }
});

export default router;
