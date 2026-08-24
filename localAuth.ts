import { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import { timingSafeEqual } from "crypto";
import type { Express, Request, Response } from "express";
import * as db from "../db";
import { getSessionCookieOptions } from "./cookies";
import { ENV } from "./env";
import { sdk } from "./sdk";

function matchesPassword(candidate: unknown) {
  if (typeof candidate !== "string" || !ENV.localAdminPassword) return false;
  const expected = Buffer.from(ENV.localAdminPassword);
  const received = Buffer.from(candidate);
  return expected.length === received.length && timingSafeEqual(expected, received);
}

function isSecureRequest(req: Request) {
  const forwarded = req.headers["x-forwarded-proto"];
  const values = Array.isArray(forwarded) ? forwarded : String(forwarded ?? "").split(",");
  return req.protocol === "https" || values.some(value => value.trim().toLowerCase() === "https");
}

export function registerLocalAuthRoutes(app: Express) {
  app.post("/api/local-auth/login", async (req: Request, res: Response) => {
    if (!ENV.localAdminPassword) {
      return res.status(503).json({ error: "管理員登入尚未完成設定。" });
    }
    if (ENV.isProduction && !isSecureRequest(req)) {
      return res.status(426).json({ error: "管理員登入需要安全 HTTPS 連線。" });
    }
    if (!matchesPassword(req.body?.password)) {
      return res.status(401).json({ error: "登入密碼不正確。" });
    }

    const now = new Date();
    await db.upsertUser({
      openId: ENV.localAdminOpenId,
      name: ENV.localAdminName,
      loginMethod: "local_admin",
      lastSignedIn: now,
    });
    const sessionToken = await sdk.signSession(
      {
        openId: ENV.localAdminOpenId,
        appId: "face-to-love-independent",
        name: ENV.localAdminName,
      },
      { expiresInMs: ONE_YEAR_MS }
    );
    const cookieOptions = getSessionCookieOptions(req);
    res.cookie(COOKIE_NAME, sessionToken, { ...cookieOptions, maxAge: ONE_YEAR_MS });
    return res.json({ success: true });
  });
}
