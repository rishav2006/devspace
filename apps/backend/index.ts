import express from 'express';
import { createServer } from 'http';
import Router from './route.ts';
const app = express();
const server = createServer(app);
import cors from 'cors';
import "dotenv/config";

app.use(cors());
app.use(express.json());

// app.get('/', (req, res) => {
//     res.send('Hello yaaaaar!!')
// });

app.use('/', Router);

server.listen(8000, () => console.log('Server running on PORT:8000'));