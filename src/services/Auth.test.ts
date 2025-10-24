import { describe, expect, it, vitest } from "vitest";
import { genSaltSync } from "bcrypt";
import jwt from "jsonwebtoken";

import { AuthService } from "./Auth.service";

describe("Auth.hash", () => {
  it("should hash a password", async () => {
    const auth = new AuthService();
    const hash = await auth.hashPassword("password");
    expect(hash).not.toBe("password");
  });

  it("Should be true if comparing a hashed password", async () => {
    const auth = new AuthService();
    const hash = await auth.hashPassword("password");
    const expected = await auth.comparePassword("password", hash);
    expect(expected).toBe(true);
  });
});

describe("getToken", () => {
  it("should work", async () => {
    const auth = new AuthService();
    const user = {
      id: 1,
      email: "jon@jon.com",
      passwordHash: "sdlkfjsl",
    };
    const token = await auth.getToken(user);
    const decoded = await auth.decodeToken(token);
    expect(decoded.user).toEqual({ id: user.id, email: user.email });
  });
});
