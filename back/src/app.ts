import express, { type Express, type Request, type Response } from "express";
import { AuthRoutes } from "./modules/auth/auth.route";
import cors from "cors";

export class App {
  public readonly app: Express;

  constructor() {
    this.app = express();
    this.configureMiddlewares();
    this.configureRoutes();
  }

  private configureMiddlewares(): void {
    this.app.use(express.json());
    this.app.use(cors());
  }

  private configureRoutes(): void {
    this.app.get("/", (_req: Request, res: Response) => {
      res.status(200).json("Api en ligne");
    });

    const authRoutes = new AuthRoutes();
    this.app.use("/api/auth", authRoutes.router);
    console.log("AuthRoutes mounted on /api/auth");
  }
}
