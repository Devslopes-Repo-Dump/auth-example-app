import { Router } from "express";
import { authenticate } from "../middleware/authenticate";
import "express-async-errors";

const dogsRouter = Router();
dogsRouter.use(authenticate);

dogsRouter.get("/", (req, res) => {
  res.send(`Hello ${req.user?.email}!}`);
});

dogsRouter.post("/", (req, res) => {
  res.send("Post Dogs");
});

export { dogsRouter };
