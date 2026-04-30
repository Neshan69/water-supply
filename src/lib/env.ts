import { z } from "zod";

const schema = z.object({
  AUTH_SECRET: z.string().min(16),
});

export const env = schema.parse({
  AUTH_SECRET: process.env.AUTH_SECRET ?? "dev-secret-change-me-please",
});

