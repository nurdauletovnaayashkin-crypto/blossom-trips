import express from 'express';
import { fileURLToPath } from 'node:url';
import tourRoutes from './routes/tours.routes.js';
import { logger } from './middleware/logger.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();
const clientDir = fileURLToPath(new URL('../../client', import.meta.url));

app.use(logger);
app.use(express.json());
app.use(express.static(clientDir));
app.use('/api/tours', tourRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;
