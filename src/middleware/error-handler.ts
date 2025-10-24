import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { NotAuthenticatedError, NotFoundError } from "../errors";

export const ErrorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err instanceof ZodError) {
    res.status(400).send({ errors: JSON.parse(err.message) });
    return next();
  }
  if (err instanceof NotFoundError) {
    res.status(404).send(err.message);
    return next();
  }

  if (err instanceof NotAuthenticatedError) {
    res.status(401).send(err.message);
    return next();
  }
  console.log(err);
  if (err) {
    console.error(err);
    res.status(500).send("Internal Server Error");
    return next();
  }
  next();
};
