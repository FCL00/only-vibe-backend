import express, { Express } from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import authRoute from '@/routes/auth.route';
import appConfig from './config/app.config';

export default class App {
  private app: Express;

  constructor() {
    this.app = express();
    this.initMiddlewares();
    this.initRoutes();
  }

  private initMiddlewares() {
    this.app.use(express.json());
    this.app.use(cookieParser());
    this.app.use(
      cors({
        origin: ['http://localhost:5173/', 'https://mywebsite.com'],
        credentials: true,
      }),
    );
  }

  private initRoutes() {
    this.app.use('/api/auth', authRoute);
  }

  public start() {
    const { host, port } = appConfig;
    this.app.listen(port, host, () => {
      console.log(`server is running on http://${host}/${port}`);
    });
  }
}
