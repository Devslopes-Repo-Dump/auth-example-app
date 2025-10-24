import express, { NextFunction, Request, Response } from "express";
import { dogsRouter } from "./routes/dog.controller";
import authRouter from "./routes/auth.controller";
import "express-async-errors";
import { ErrorHandler as errorHandler } from "./middleware/error-handler";
import { z } from "zod";
import { userJWTSchema } from "./types/auth.schemas";

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      DATABASE_URL: string;
      secret: string;
    }
  }
  namespace Express {
    export interface Request {
      user?: z.infer<typeof userJWTSchema>["user"];
    }
  }
}

const app = express();
app.use(express.json());

app.use("/dogs", dogsRouter);
app.use("/auth", authRouter);

app.use(errorHandler);
app.listen(4000);
