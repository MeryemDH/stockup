import * as dotenv from 'dotenv';
dotenv.config({ path: `.env.${process.env.NODE_ENV || 'development'}` });

import { PrismaClient, Role, AccountStatus } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import * as bcrypt from 'bcryptjs';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Start seeding...');

  const adminExists = await prisma.user.findFirst({
    where: { role: Role.ADMIN },
  });

  if (adminExists) {
    console.log('✅ Admin already exists');
    return;
  }

  const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS ?? '12');

  const hashedPassword = await bcrypt.hash(
    process.env.ADMIN_PASSWORD ?? 'Password123.',
    saltRounds,
  );

  const admin = await prisma.user.create({
    data: {
      email: process.env.ADMIN_EMAIL ?? 'admin@example.com',
      password: hashedPassword,
      role: Role.ADMIN,
      accountStatus: AccountStatus.ACTIVE,
      profile: {
        create: {
          firstName: 'Admin',
          lastName: 'Admin',
          phoneNumber: '1234567890',
          address: '123 Main St',
          city: 'New York',
          country: 'USA',
        },
      },
    },
  });

  console.log(`✅ Admin created — id: ${admin.id}`);
}

main()
  .catch((error) => {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await pool.end();
    await prisma.$disconnect();
  });
