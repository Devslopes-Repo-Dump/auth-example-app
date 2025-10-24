import { NextFunction, Request, Response } from "express";
import { AuthService } from "../services/Auth.service";
import { NotAuthenticatedError } from "../errors";

const authService = new AuthService();

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (!req.headers.authorization) {
    throw new NotAuthenticatedError("No authorization header provided");
  }

  const authHeader = req.headers.authorization;

  const splitAuthHeader = authHeader.split(" ");

  if (splitAuthHeader.length !== 2 || splitAuthHeader[0] !== "Bearer") {
    throw new NotAuthenticatedError("Invalid authorization header");
  }

  const userInfo = await authService.decodeToken(splitAuthHeader[1]);

  req.user = userInfo.user;

  next();
};
