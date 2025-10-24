import { User } from "@prisma/client";
import { prisma } from "../prisma";
import bcrypt from "bcrypt";
import {
  ConflictError,
  InternalServerError,
  NotAuthenticatedError,
  NotFoundError,
} from "../errors";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { signupUserSchema, userJWTSchema } from "../types/auth.schemas";
import { merge } from "remeda";

const secret = "secret";

export class AuthService {
  createUser(user: Omit<User, "id">) {
    return prisma.user.create({ data: user });
  }

  hashPassword(password: string) {
    return bcrypt.hash(password, process.env.secret);
  }

  comparePassword(password: string, hash: string) {
    return bcrypt.compare(password, hash);
  }

  getToken(userWithoutPassword: Omit<User, "passwordHash">) {
    return jwt.sign({ user: userWithoutPassword }, secret, {
      expiresIn: "1h",
    });
  }

  async login({ email, password }: { email: string; password: string }) {
    const user = await this.getUserOrThrow(email);
    if (!(await this.comparePassword(password, user.passwordHash))) {
      throw new NotAuthenticatedError("User not found");
    }
    const { passwordHash, ...userWithoutPassword } = user;

    return this.getToken(userWithoutPassword);
  }

  async getUserOrThrow(email: string) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      throw new NotFoundError("User not found");
    }
    return user;
  }

  async getUserIfExists(email: string) {
    return await prisma.user.findUnique({ where: { email } });
  }

  async decodeToken(token: string) {
    return userJWTSchema.parse(await jwt.verify(token, secret));
  }

  async signup(user: z.infer<typeof signupUserSchema>) {
    const passwordHash = await this.hashPassword(user.password);

    if (await this.getUserIfExists(user.email)) {
      throw new ConflictError("User already exists");
    }
    const { password, ...userWithoutPassword } = user;

    this.createUser(merge(user, { passwordHash }));
    const newUser = await this.createUser({
      ...userWithoutPassword,
      passwordHash,
    }).catch((err) => {
      console.error(err);
      throw new InternalServerError("Could not create user");
    });

    return newUser;
  }
}
