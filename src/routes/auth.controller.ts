import { Router } from "express";
import { signupUserSchema } from "../types/auth.schemas";
import { AuthService } from "../services/Auth.service";
import { z } from "zod";
import "express-async-errors";

const authRouter = Router();
const authService = new AuthService();

authRouter.post("/login", async (req, res) => {
  const userLoginInfo = z
    .object({
      email: z.string(),
      password: z.string(),
    })
    .parse(req.body);

  const token = await authService.login(userLoginInfo);

  res.status(201).send({ token });
});

authRouter.post("/signup", async (req, res) => {
  const body = signupUserSchema.parse(req.body);
  const user = await authService.signup(body);
  const { passwordHash, ...userWithoutPassword } = user;
  res.status(201).send({ token: authService.getToken(userWithoutPassword) });
});

export default authRouter;
