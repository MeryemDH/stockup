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

  const adminEmail = process.env.ADMIN_EMAIL;
  if (!adminEmail) {
    throw new Error('ADMIN_EMAIL environment variable is required for seeding');
  }

  const admin = await prisma.user.create({
    data: {
      email: adminEmail,
      username: process.env.ADMIN_USERNAME ?? 'Admin',
      password: hashedPassword,
      role: Role.ADMIN,
      accountStatus: AccountStatus.ACTIVE,
      isVerified: true,
    },
  });

  console.log(`✅ Admin created — id: ${admin.id}`);

  /* ── Categories ─────────────────────────────────────────────────── */

  const categoriesData = [
    {
      displayNames: {
        FR: 'Soins du visage',
        AR: 'العناية بالوجه',
      },
      descriptions: {
        FR: 'Crèmes, sérums et masques pour le visage',
        AR: 'كريمات ومصل وأقنعة للوجه',
      },
    },
    {
      displayNames: {
        FR: 'Soins du corps',
        AR: 'العناية بالجسم',
      },
      descriptions: {
        FR: 'Lotions, huiles et gommages corporels',
        AR: 'مستحضرات وزيوت وقشور الجسم',
      },
    },
    {
      displayNames: {
        FR: 'Soins capillaires',
        AR: 'العناية بالشعر',
      },
      descriptions: {
        FR: 'Shampooings, soins et masques capillaires',
        AR: 'شامبو وبلسم وأقنعة للشعر',
      },
    },
    {
      displayNames: {
        FR: 'Hygiène bucco-dentaire',
        AR: 'النظافة الفموية',
      },
      descriptions: {
        FR: 'Dentifrices, bains de bouche et brosses',
        AR: 'معجون أسنان وغسول الفم والفرش',
      },
    },
    {
      displayNames: {
        FR: 'Hygiène intime',
        AR: 'النظافة الحميمة',
      },
      descriptions: {
        FR: "Produits de soin et d'hygiène intime",
        AR: 'منتجات العناية الحميمة',
      },
    },
    {
      displayNames: {
        FR: 'Déodorants & Parfums',
        AR: 'مزيلات العرق والعطور',
      },
      descriptions: {
        FR: 'Déodorants, anti-transpirants et eaux de toilette',
        AR: 'مزيلات عرق ومضادات التعرق والعطور',
      },
    },
    {
      displayNames: {
        FR: 'Nutrition sportive',
        AR: 'التغذية الرياضية',
      },
      descriptions: {
        FR: 'Protéines, créatine et compléments sportifs',
        AR: 'بروتينات وكرياتين ومكملات رياضية',
      },
    },
    {
      displayNames: {
        FR: 'Vitamines & Compléments',
        AR: 'الفيتامينات والمكملات',
      },
      descriptions: {
        FR: 'Vitamines, minéraux et compléments alimentaires',
        AR: 'فيتامينات ومعادن ومكملات غذائية',
      },
    },
    {
      displayNames: { FR: 'Maquillage', AR: 'مستحضرات التجميل' },
      descriptions: {
        FR: 'Fond de teint, rouges à lèvres et fards',
        AR: 'كريم الأساس وأحمر الشفاه وظلال العيون',
      },
    },
    {
      displayNames: {
        FR: 'Solaires & Protection',
        AR: 'الحماية من الشمس',
      },
      descriptions: {
        FR: 'Crèmes solaires, après-soleil et autobronzants',
        AR: 'واقيات شمس وكريمات ما بعد الشمس',
      },
    },
  ];

  const createdCategories: { id: string }[] = [];

  for (const cat of categoriesData) {
    const displayNameKey = await prisma.translationKey.create({
      data: {
        translations: {
          create: [
            { language: 'FR', text: cat.displayNames.FR },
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
    console.log(`✅ Category created — ${cat.displayNames.FR}`);
  }

  /* ── Products ───────────────────────────────────────────────────── */

  const productsData = [
    {
      categoryIndex: 0,
      price: 34.9,
      stock: 85,
      stockStatus: StockStatus.IN_STOCK,
      displayNames: {
        FR: 'Sérum Vitamine C 20%',
        AR: 'سيروم فيتامين سي 20%',
      },
      descriptions: {
        FR: 'Sérum éclaircissant anti-taches à la vitamine C pure',
        AR: 'سيروم مضيء لمكافحة البقع بفيتامين C النقي',
      },
      images: [
        {
          cloudinaryId: 'products/serum_vitc',
          url: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400',
          order: 1,
        },
      ],
    },
    {
      categoryIndex: 0,
      price: 28.5,
      stock: 60,
      stockStatus: StockStatus.IN_STOCK,
      displayNames: {
        FR: 'Crème Hydratante Acide Hyaluronique',
        AR: 'كريم مرطب بحمض الهيالورونيك',
      },
      descriptions: {
        FR: "Crème hydratante intense à l'acide hyaluronique triple action",
        AR: 'كريم مرطب مكثف بحمض الهيالورونيك ثلاثي الفعل',
      },
      images: [
        {
          cloudinaryId: 'products/creme_ha',
          url: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400',
          order: 1,
        },
      ],
    },
    {
      categoryIndex: 1,
      price: 19.9,
      stock: 120,
      stockStatus: StockStatus.IN_STOCK,
      displayNames: {
        FR: 'Huile de Coco Bio',
        AR: 'زيت جوز الهند العضوي',
      },
      descriptions: {
        FR: 'Huile de coco vierge bio multi-usages corps et cheveux',
        AR: 'زيت جوز الهند البكر العضوي متعدد الاستخدامات',
      },
      images: [
        {
          cloudinaryId: 'products/huile_coco',
          url: 'https://images.unsplash.com/photo-1595348020949-87cdfbb44174?w=400',
          order: 1,
        },
      ],
    },
    {
      categoryIndex: 1,
      price: 15.5,
      stock: 8,
      stockStatus: StockStatus.LOW_STOCK,
      displayNames: {
        FR: 'Gommage Corps Sucre & Argan',
        AR: 'مقشر الجسم بالسكر وزيت الأرغان',
      },
      descriptions: {
        FR: "Gommage exfoliant doux au sucre et à l'huile d'argan",
        AR: 'مقشر لطيف بالسكر وزيت الأرغان',
      },
      images: [
        {
          cloudinaryId: 'products/gommage_argan',
          url: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400',
          order: 1,
        },
      ],
    },
    {
      categoryIndex: 2,
      price: 22.0,
      stock: 0,
      stockStatus: StockStatus.OUT_OF_STOCK,
      displayNames: {
        FR: 'Shampooing Kératine Lissant',
        AR: 'شامبو الكيراتين المنعم',
      },
      descriptions: {
        FR: 'Shampooing lissant à la kératine pour cheveux frisés et rebelles',
        AR: 'شامبو منعم بالكيراتين للشعر المجعد والعصي',
      },
      images: [
        {
          cloudinaryId: 'products/shampoo_keratine',
          url: 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400',
          order: 1,
        },
      ],
    },
    {
      categoryIndex: 2,
      price: 27.9,
      stock: 45,
      stockStatus: StockStatus.IN_STOCK,
      displayNames: {
        FR: "Masque Capillaire Huile d'Argan",
        AR: 'قناع الشعر بزيت الأرغان',
      },
      descriptions: {
        FR: "Masque nourrissant intense à l'huile d'argan pour cheveux secs",
        AR: 'قناع مغذي مكثف بزيت الأرغان للشعر الجاف',
      },
      images: [
        {
          cloudinaryId: 'products/masque_argan',
          url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400',
          order: 1,
        },
      ],
    },
    {
      categoryIndex: 3,
      price: 12.5,
      stock: 200,
      stockStatus: StockStatus.IN_STOCK,
      displayNames: {
        FR: 'Dentifrice Blancheur Charbon Actif',
        AR: 'معجون أسنان التبييض بالفحم النشط',
      },
      descriptions: {
        FR: 'Dentifrice blanchissant au charbon actif sans fluorure',
        AR: 'معجون أسنان مبيض بالفحم النشط بدون فلوريد',
      },
      images: [
        {
          cloudinaryId: 'products/dentifrice_charbon',
          url: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400',
          order: 1,
        },
      ],
    },
    {
      categoryIndex: 4,
      price: 9.9,
      stock: 180,
      stockStatus: StockStatus.IN_STOCK,
      displayNames: {
        FR: 'Gel Lavant Intime pH Équilibré',
        AR: 'جل غسيل حميم متوازن pH',
      },
      descriptions: {
        FR: 'Gel lavant intime doux pH 5.5 sans savon ni parfum',
        AR: 'جل غسيل حميم لطيف pH 5.5 خالٍ من الصابون والعطر',
      },
      images: [
        {
          cloudinaryId: 'products/gel_intime',
          url: 'https://images.unsplash.com/photo-1631214500004-30bb6bcacdf6?w=400',
          order: 1,
        },
      ],
    },
    {
      categoryIndex: 5,
      price: 11.9,
      stock: 150,
      stockStatus: StockStatus.IN_STOCK,
      displayNames: {
        FR: "Déodorant Pierre d'Alun Naturel",
        AR: 'مزيل عرق حجر الشبة الطبيعي',
      },
      descriptions: {
        FR: "Déodorant naturel pierre d'alun sans aluminium ni alcool",
        AR: 'مزيل عرق طبيعي من حجر الشبة خالٍ من الألومنيوم والكحول',
      },
      images: [
        {
          cloudinaryId: 'products/deo_alun',
          url: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400',
          order: 1,
        },
      ],
    },
    {
      categoryIndex: 6,
      price: 49.9,
      stock: 5,
      stockStatus: StockStatus.LOW_STOCK,
      displayNames: {
        FR: 'Whey Protéine Chocolat 1kg',
        AR: 'بروتين واي بالشوكولاتة 1 كجم',
      },
      descriptions: {
        FR: 'Protéine de lactosérum saveur chocolat riche en BCAA',
        AR: 'بروتين مصل اللبن بنكهة الشوكولاتة غني بـ BCAA',
      },
      images: [
        {
          cloudinaryId: 'products/whey_choco',
          url: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400',
          order: 1,
        },
      ],
    },
    {
      categoryIndex: 6,
      price: 29.9,
      stock: 0,
      stockStatus: StockStatus.OUT_OF_STOCK,
      displayNames: {
        FR: 'Créatine Monohydrate Pure 500g',
        AR: 'كرياتين مونوهيدرات نقي 500 جم',
      },
      descriptions: {
        FR: 'Créatine monohydrate micronisée 100% pure pour la performance',
        AR: 'كرياتين مونوهيدرات مجهري نقي 100% لتحسين الأداء',
      },
      images: [
        {
          cloudinaryId: 'products/creatine',
          url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400',
          order: 1,
        },
      ],
    },
    {
      categoryIndex: 7,
      price: 18.9,
      stock: 90,
      stockStatus: StockStatus.IN_STOCK,
      displayNames: {
        FR: 'Vitamine D3 + K2 2000 UI',
        AR: 'فيتامين د3 + ك2 2000 وحدة',
      },
      descriptions: {
        FR: 'Complément vitamines D3 et K2 pour os et immunité',
        AR: 'مكمل فيتامين د3 وك2 للعظام والمناعة',
      },
      images: [
        {
          cloudinaryId: 'products/vitd3k2',
          url: 'https://images.unsplash.com/photo-1550572017-edd951aa8f72?w=400',
          order: 1,
        },
      ],
    },
    {
      categoryIndex: 7,
      price: 24.5,
      stock: 70,
      stockStatus: StockStatus.IN_STOCK,
      displayNames: {
        FR: 'Oméga 3 Huile de Poisson 1000mg',
        AR: 'أوميغا 3 زيت السمك 1000 ملغ',
      },
      descriptions: {
        FR: 'Capsules oméga 3 EPA DHA pour coeur et cerveau',
        AR: 'كبسولات أوميغا 3 EPA DHA لصحة القلب والدماغ',
      },
      images: [
        {
          cloudinaryId: 'products/omega3',
          url: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400',
          order: 1,
        },
      ],
    },
    {
      categoryIndex: 8,
      price: 32.0,
      stock: 55,
      stockStatus: StockStatus.IN_STOCK,
      displayNames: {
        FR: 'Fond de Teint Longue Tenue SPF 30',
        AR: 'كريم أساس طويل الأمد SPF 30',
      },
      descriptions: {
        FR: 'Fond de teint fluide longue tenue avec protection solaire SPF 30',
        AR: 'كريم أساس سائل طويل الأمد مع حماية SPF 30',
      },
      images: [
        {
          cloudinaryId: 'products/fond_teint',
          url: 'https://images.unsplash.com/photo-1631214524020-3c69888f8f42?w=400',
          order: 1,
        },
      ],
    },
    {
      categoryIndex: 9,
      price: 21.9,
      stock: 40,
      stockStatus: StockStatus.IN_STOCK,
      displayNames: {
        FR: 'Crème Solaire SPF 50+ Visage',
        AR: 'كريم واقٍ من الشمس SPF 50+ للوجه',
      },
      descriptions: {
        FR: 'Crème solaire haute protection SPF 50+ non grasse pour le visage',
        AR: 'واقي شمس عالي الحماية SPF 50+ غير دهني للوجه',
      },
      images: [
        {
          cloudinaryId: 'products/spf50_visage',
          url: 'https://images.unsplash.com/photo-1556228841-a3c527ebefe5?w=400',
          order: 1,
        },
      ],
    },
  ];

  for (const prod of productsData) {
    const displayNameKey = await prisma.translationKey.create({
      data: {
        translations: {
          create: [
            { language: 'FR', text: prod.displayNames.FR },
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
          connect: { id: createdCategories[prod.categoryIndex].id },
        },
        images: {
          create: prod.images,
        },
      },
    });

    console.log(`✅ Product created — ${prod.displayNames.FR}`);
    console.log(`✅ Product created — ${product.id}`);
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
