import {betterAuth} from 'better-auth'
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { PrismaClient } from './generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { nextCookies } from 'better-auth/next-js';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export const auth = betterAuth({
    database: prismaAdapter(prisma, {provider: "postgresql"}),
    emailAndPassword: {
        enabled: true,
    },
    socialProviders: {
        github: {
            clientId: "",
            clientSecret: "",
        },
        google: {
            clientId: "",
            clientSecret: "",
        }
    },
    plugins: [nextCookies()],
});