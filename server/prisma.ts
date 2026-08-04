import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from './generated/prisma/client';

const connectionString = process.env.DATABASE_URL ?? 'postgresql://booknest:booknest@localhost:5432/booknest';
const adapter = new PrismaPg({ connectionString });
export const prisma = new PrismaClient({ adapter });
