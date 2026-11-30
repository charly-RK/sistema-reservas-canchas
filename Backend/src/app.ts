import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';

import registroRoutes from './routes/registro.routes';
import canchasRoutes from './routes/canchas.routes';
import reservacionRoutes from './routes/reservacion.routes';
import pagoRoutes from './routes/pago.routes';
import { authMiddleware } from './middleware/auth.middleware';

const app = express();

app.use(cors());
app.use(express.json());

// Public routes
app.use('/auth', registroRoutes);
app.use('/canchas', canchasRoutes);
app.use('/reservas', reservacionRoutes);

// Protected routes
app.use('/pagos', authMiddleware, pagoRoutes);

app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

// Centralized error handling middleware
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error';
  res.status(statusCode).json({ error: message });
});

export default app;
