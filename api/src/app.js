import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import { env } from './config/env.js';
import { uploadRoot } from './lib/upload.js';
import apiRoutes from './routes/index.js';
import { getSitemap, getRobots } from './controllers/sitemap.controller.js';
import { notFoundHandler, errorHandler } from './middlewares/errorHandler.js';

export const app = express();
app.set("trust proxy", 1);

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(
  cors({
    origin: env.corsOrigin.length ? env.corsOrigin : true,
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());
app.use(morgan(env.nodeEnv === 'development' ? 'dev' : 'combined'));
app.use('/uploads', express.static(uploadRoot));

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'pci-api', env: env.nodeEnv });
});

app.get('/sitemap.xml', getSitemap);
app.get('/robots.txt', getRobots);

app.use('/api', apiRoutes);

app.use(notFoundHandler);
app.use(errorHandler);
