import { Router, type Request, type Response } from "express";
import { copyS3Object } from "./utils/utils";
const router = Router();

let savedProjects: any[] = [];

router.post("/api/submit-data", async (req: Request, res: Response) => {
  try {
    // res.json(req.body);
    const data = req.body;
    const s3Path = await copyS3Object(
      "devspace-project-bucket",
      data.framework,
      data.codeName,
      data.userCodeName,
    );
    if (!s3Path) {
      return res.status(400).json({ error: "Failed to copy starter template" });
    }
    savedProjects.push(s3Path);
    return res.json(s3Path);
  } catch (error) {
    console.error("S3 copy error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/api/projects", (req: Request, res: Response) => {
  res.json(savedProjects);
});

export default router;
