import express, { Express } from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import userRoute from '@/routes/user.route';
import postRoute from '@/routes/post.route';
import authRoute from '@/routes/auth.route';

import appConfig from './config/app.config';
import path from 'path';

import { createServer, Server as HttpServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';

export default class App {
  private app: Express;
  private server: HttpServer;
  private io!: SocketIOServer;

  constructor() {
    this.app = express();
    this.server = createServer(this.app);
    this.initMiddlewares();
    this.initRoutes();
    this.initSocket();
  }

  private initMiddlewares() {
    this.app.use(express.json());
    this.app.use(cookieParser());
    this.app.use('/uploads', express.static(path.join(__dirname, '../uploads')));
    this.app.use(
      cors({
        origin: ['http://localhost:5173', 'https://mywebsite.com'],
        credentials: true,
      }),
    );
  }

  private initRoutes() {
    this.app.use('/api/users', userRoute);
    this.app.use('/api/posts', postRoute);
    this.app.use('/api/auth', authRoute);
  }

  private initSocket(){
    this.io = new SocketIOServer(this.server, {
      cors: {
        origin: ['http://localhost:5173', 'https://mywebsite.com'],
        credentials: true
      }
    })

    this.io.on("connection", (socket) => {
      console.log("User connected: ", socket.id)

      socket.on("chat message", (msg) => {
        console.log("💬 Message received:", msg);
        this.io.emit("chat message", { user: socket.id, text: msg });
      })

      socket.on("disconnect", () => {
        console.log("User Disconnected: ", socket.id)
      })

    })
  }


  public start() {
    const { host, port } = appConfig;
    this.app.listen(port, host, () => {
      console.log(`server is running on http://${host}/${port}`);
    });
  }
}
