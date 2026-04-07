import * as dotenv from 'dotenv';
dotenv.config({ path: `.env.${process.env.NODE_ENV || 'development'}` });

import { PrismaClient, Role, AccountStatus, StockStatus } from '@prisma/client';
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
    process.env.ADMIN_PASSWORD ?? 'Password123!',
    saltRounds,
  );

  const admin = await prisma.user.create({
    data: {
      email: process.env.ADMIN_EMAIL ?? 'meriamdhouib25@gmail.com',
      username: 'admin',
      password: hashedPassword,
      role: Role.ADMIN,
      accountStatus: AccountStatus.ACTIVE,
      isVerified: true,
    },
  });

  console.log(`✅ Admin created — id: ${admin.id}`);

  /* ── Seed Categories ──────────────────────────────────────────────── */
  /* ── Categories (10) ───────────────────────────────────── */

  const categoriesData = Array.from({ length: 10 }).map((_, i) => ({
    displayNames: {
      FR: `Catégorie ${i + 1}`,
      EN: `Category ${i + 1}`,
      AR: `الفئة ${i + 1}`,
    },
    descriptions: {
      FR: `Description catégorie ${i + 1}`,
      EN: `Category description ${i + 1}`,
      AR: `وصف الفئة ${i + 1}`,
    },
  }));

  const createdCategories: { id: string }[] = [];

  for (const cat of categoriesData) {
    const displayNameKey = await prisma.translationKey.create({
      data: {
        translations: {
          create: [
            { language: 'FR', text: cat.displayNames.FR },
            { language: 'EN', text: cat.displayNames.EN },
            { language: 'AR', text: cat.displayNames.AR },
          ],
        },
      },
    });

    const descriptionKey = await prisma.translationKey.create({
      data: {
        translations: {
          create: [
            { language: 'FR', text: cat.descriptions.FR },
            { language: 'EN', text: cat.descriptions.EN },
            { language: 'AR', text: cat.descriptions.AR },
          ],
        },
      },
    });

    const category = await prisma.category.create({
      data: {
        displayNameId: displayNameKey.id,
        descriptionId: descriptionKey.id,
        createdById: admin.id,
        updatedById: admin.id,
      },
    });

    createdCategories.push(category);
    console.log(`✅ Category created — id: ${category.id}`);
  }

  /* ── Products (15) ─────────────────────────────────────── */

  const productsData = Array.from({ length: 15 }).map((_, i) => ({
    price: Math.floor(Math.random() * 500) + 10,
    stock: Math.floor(Math.random() * 100),

    stockStatus:
      i % 3 === 0
        ? StockStatus.OUT_OF_STOCK
        : i % 2 === 0
          ? StockStatus.LOW_STOCK
          : StockStatus.IN_STOCK,
    categoryIndex: i % 10,

    displayNames: {
      FR: `Produit ${i + 1}`,
      EN: `Product ${i + 1}`,
      AR: `منتج ${i + 1}`,
    },

    descriptions: {
      FR: `Description produit ${i + 1}`,
      EN: `Product description ${i + 1}`,
      AR: `وصف المنتج ${i + 1}`,
    },

    images: [
      {
        cloudinaryId: `products/product_${i + 1}`,
        url: `https://res.cloudinary.com/demo/image/upload/products/product_${i + 1}.jpg`,
        order: 1,
      },
    ],
  }));

  for (const prod of productsData) {
    const displayNameKey = await prisma.translationKey.create({
      data: {
        translations: {
          create: [
            { language: 'FR', text: prod.displayNames.FR },
            { language: 'EN', text: prod.displayNames.EN },
            { language: 'AR', text: prod.displayNames.AR },
          ],
        },
      },
    });

    const descriptionKey = await prisma.translationKey.create({
      data: {
        translations: {
          create: [
            { language: 'FR', text: prod.descriptions.FR },
            { language: 'EN', text: prod.descriptions.EN },
            { language: 'AR', text: prod.descriptions.AR },
          ],
        },
      },
    });

    const product = await prisma.product.create({
      data: {
        price: prod.price,
        stock: prod.stock,
        stockStatus: prod.stockStatus,
        displayNameId: displayNameKey.id,
        descriptionId: descriptionKey.id,
        createdById: admin.id,
        updatedById: admin.id,
        categories: {
          connect: {
            id: createdCategories[prod.categoryIndex].id,
          },
        },
        images: {
          create: prod.images,
        },
      },
    });

    console.log(`✅ Product created — id: ${product.id}`);
  }

  console.log('🎉 Seeding completed!');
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
