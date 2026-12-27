import express from 'express';
import { createServer } from 'http';
import "dotenv/config";
import Router from './route';
const app = express();
const server = createServer(app);
import ProjectRoute from './routes/project.routes'
import cors from 'cors';

app.use(cors());
app.use(express.json());

// app.get('/', (req, res) => {
//     res.send('Hello yaaaaar!!')
// });

app.use('/', Router);

app.use('/projects', ProjectRoute);

server.listen(8000, () => console.log('Server running on PORT:8000'));