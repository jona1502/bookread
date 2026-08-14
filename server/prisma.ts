import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from './generated/prisma/client';

const connectionString = process.env.DATABASE_URL ?? (process.env.NODE_ENV === 'production' ? '' : 'postgresql://bookstate:bookstate@localhost:5432/bookstate');
if (!connectionString) throw new Error('DATABASE_URL is required in production');
const adapter = new PrismaPg({ connectionString });
export const prisma = new PrismaClient({ adapter });
