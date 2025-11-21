import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient({
  adapter: {
    type: "postgresql",
    url: process.env.DATABASE_URL, // your database URL from .env
  },
});