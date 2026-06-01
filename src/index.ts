import dotenv from 'dotenv';
dotenv.config();

import type { Request, Response } from 'express';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import morgan from 'morgan';
import userRoutes from './routes/userRoutes.js';
import tareaRoutes from './routes/tareaRoutes.js';
import sesionRoutes from './routes/sesionRoutes.js';

mongoose
  .connect(process.env.DB_CONNECTION_STRING as string)
  .then(() => {
    console.log('Base de datos conectada');
  })
  .catch((error) => {
    console.log(error);
    console.log('Error al conectarse a la base de datos');
  });

const app = express();
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

app.get('/health', async (_req: Request, res: Response) => {
  res.send({ message: '¡Mapache OK!' });
});

app.get('/', async (_req: Request, res: Response) => {
  res.redirect('/health');
});

app.use('/api/user', userRoutes);
app.use('/api/task', tareaRoutes);
app.use('/api/sessions', sesionRoutes);

const port = process.env.port || 3000;

app.listen(port, () => {
  console.log('Mapache corriendo en el puerto: ' + port);
});
