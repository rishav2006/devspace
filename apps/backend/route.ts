import { Router, type Request, type Response } from 'express';
const router = Router();

let savedProjects: any[] = [];

router.post('/api/submit-data', (req: Request, res: Response) => {
    savedProjects.push(req.body);
    res.json(req.body);
});

router.get('/api/projects', (req: Request, res: Response) => {
    res.json(savedProjects);
});

export default router;