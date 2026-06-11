import type { User } from '@shared/types/user';
import type { CustomerNode } from '@features/customers/types';
import type { OrderNode } from '@features/orders/types';
import type { DiscountNode } from '@features/discounts/types';
import type { ProductNode } from '@features/products/types';
import type { ProductImage } from '@shared/types/products';
import type { CalendarEvent } from '@shared/types/calandar';
import type { localizedText } from '@shared/types/translation';
import {
  OrderStatus,
  UserRole,
  UserAccountStatus,
  UserLegalVerificationStatus,
  DiscountType,
  DiscountStatus,
  SaleUnit,
  StockStatus
} from '@shared/types/enum';
import { LanguageCodeEnum } from '@shared/enums/language-code';

/* -------------------------------------------------------------------------- */
/*                                  Helpers                                   */
/* -------------------------------------------------------------------------- */

function mkText(text: string): localizedText {
  return {
    id: `lk-${text.slice(0, 10).replace(/\s/g, '-').toLowerCase()}`,
    originalText: text,
    originalLanguage: { code: LanguageCodeEnum.FR },
    translations: []
  };
}

function mkImage(url: string, productId: string): ProductImage {
  return {
    id: `img-${productId}`,
    cloudinaryId: `mock_${productId}`,
    url,
    order: 0,
    createdAt: new Date('2025-01-01T00:00:00Z'),
    productId
  };
}

function daysFromNow(days: number, hour = 9): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
}

/* -------------------------------------------------------------------------- */
/*                          Mock Dashboard Categories                         */
/* -------------------------------------------------------------------------- */

type MockDashboardCategory = {
  id: string;
  name: string;
  isActive: boolean;
  productCount: number;
};

export const mockCategories: MockDashboardCategory[] = [
  { id: 'cat-1', name: 'Électronique', isActive: true, productCount: 12 },
  { id: 'cat-2', name: 'Vêtements', isActive: true, productCount: 24 },
  { id: 'cat-3', name: 'Maison & Déco', isActive: true, productCount: 8 },
  { id: 'cat-4', name: 'Sport', isActive: true, productCount: 15 },
  { id: 'cat-5', name: 'Alimentation', isActive: false, productCount: 0 }
];

/* -------------------------------------------------------------------------- */
/*                              Mock Products                                 */
/* -------------------------------------------------------------------------- */

const mkCat = (id: string, name: string) => ({ id, categoryDisplayName: mkText(name) });

export const mockProducts: ProductNode[] = [
  {
    id: 'prod-1',
    price: 149.99,
    stock: 42,
    isActive: true,
    createdAt: new Date('2025-09-15T10:30:00Z'),
    updatedAt: new Date('2025-09-15T10:30:00Z'),
    stockStatus: StockStatus.IN_STOCK,
    saleUnit: SaleUnit.PIECE,
    displayNameId: 'dn-prod-1',
    images: [mkImage('https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200', 'prod-1')],
    productDisplayName: mkText('Casque Bluetooth Premium'),
    description: mkText('Son haute fidélité avec réduction de bruit active'),
    categories: [mkCat('cat-1', 'Électronique')],
    productsCount: 1,
    lowStockThreshold: 5,
    discount: null
  },
  {
    id: 'prod-2',
    price: 289.0,
    stock: 8,
    isActive: true,
    createdAt: new Date('2025-08-20T14:00:00Z'),
    updatedAt: new Date('2025-08-20T14:00:00Z'),
    stockStatus: StockStatus.LOW_STOCK,
    saleUnit: SaleUnit.PIECE,
    displayNameId: 'dn-prod-2',
    images: [mkImage('https://images.unsplash.com/photo-1551028719-00167b16eac5?w=200', 'prod-2')],
    productDisplayName: mkText('Veste en Cuir Milano'),
    description: mkText('Cuir véritable italien, coupe ajustée'),
    categories: [mkCat('cat-2', 'Vêtements')],
    productsCount: 1,
    lowStockThreshold: 10,
    discount: null
  },
  {
    id: 'prod-3',
    price: 79.5,
    stock: 0,
    isActive: true,
    createdAt: new Date('2025-10-01T09:00:00Z'),
    updatedAt: new Date('2025-10-01T09:00:00Z'),
    stockStatus: StockStatus.OUT_OF_STOCK,
    saleUnit: SaleUnit.PIECE,
    displayNameId: 'dn-prod-3',
    images: [mkImage('https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=200', 'prod-3')],
    productDisplayName: mkText('Lampe Design Scandinave'),
    description: mkText('Lampe de bureau en bois et métal brossé'),
    categories: [mkCat('cat-3', 'Maison & Déco')],
    productsCount: 1,
    lowStockThreshold: 5,
    discount: null
  },
  {
    id: 'prod-4',
    price: 129.0,
    stock: 56,
    isActive: true,
    createdAt: new Date('2025-07-12T16:45:00Z'),
    updatedAt: new Date('2025-07-12T16:45:00Z'),
    stockStatus: StockStatus.IN_STOCK,
    saleUnit: SaleUnit.PIECE,
    displayNameId: 'dn-prod-4',
    images: [mkImage('https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200', 'prod-4')],
    productDisplayName: mkText('Chaussures de Running X-Trail'),
    description: mkText('Ultra légères avec semelle GripMax'),
    categories: [mkCat('cat-4', 'Sport')],
    productsCount: 1,
    lowStockThreshold: 10,
    discount: null
  },
  {
    id: 'prod-5',
    price: 199.0,
    stock: 3,
    isActive: true,
    createdAt: new Date('2025-11-05T11:20:00Z'),
    updatedAt: new Date('2025-11-05T11:20:00Z'),
    stockStatus: StockStatus.LOW_STOCK,
    saleUnit: SaleUnit.PIECE,
    displayNameId: 'dn-prod-5',
    images: [mkImage('https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200', 'prod-5')],
    productDisplayName: mkText('Montre Connectée ProFit'),
    description: mkText("GPS intégré, suivi cardiaque, 7 jours d'autonomie"),
    categories: [mkCat('cat-1', 'Électronique'), mkCat('cat-4', 'Sport')],
    productsCount: 1,
    lowStockThreshold: 5,
    discount: null
  },
  {
    id: 'prod-6',
    price: 69.99,
    stock: 120,
    isActive: true,
    createdAt: new Date('2025-06-28T08:15:00Z'),
    updatedAt: new Date('2025-06-28T08:15:00Z'),
    stockStatus: StockStatus.IN_STOCK,
    saleUnit: SaleUnit.PIECE,
    displayNameId: 'dn-prod-6',
    images: [mkImage('https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200', 'prod-6')],
    productDisplayName: mkText('Sac à Dos Urban Explorer'),
    description: mkText('Compartiment laptop 15", imperméable'),
    categories: [mkCat('cat-2', 'Vêtements')],
    productsCount: 1,
    lowStockThreshold: 20,
    discount: null
  },
  {
    id: 'prod-7',
    price: 59.99,
    stock: 34,
    isActive: false,
    createdAt: new Date('2025-05-10T13:30:00Z'),
    updatedAt: new Date('2025-05-10T13:30:00Z'),
    stockStatus: StockStatus.IN_STOCK,
    saleUnit: SaleUnit.PIECE,
    displayNameId: 'dn-prod-7',
    images: [mkImage('https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200', 'prod-7')],
    productDisplayName: mkText('Enceinte Portable Wave'),
    description: mkText('Bluetooth 5.3, basse profonde, étanche IP67'),
    categories: [mkCat('cat-1', 'Électronique')],
    productsCount: 1,
    lowStockThreshold: 10,
    discount: null
  },
  {
    id: 'prod-8',
    price: 34.9,
    stock: 88,
    isActive: true,
    createdAt: new Date('2025-04-22T10:00:00Z'),
    updatedAt: new Date('2025-04-22T10:00:00Z'),
    stockStatus: StockStatus.IN_STOCK,
    saleUnit: SaleUnit.BOX,
    displayNameId: 'dn-prod-8',
    images: [mkImage('https://images.unsplash.com/photo-1629949009765-40fc74c9ec21?w=200', 'prod-8')],
    productDisplayName: mkText('Coussin Velours Émeraude'),
    description: mkText('Velours premium, 45x45cm'),
    categories: [mkCat('cat-3', 'Maison & Déco')],
    productsCount: 1,
    lowStockThreshold: 15,
    discount: null
  }
];

/* -------------------------------------------------------------------------- */
/*                              Mock Customers                                */
/* -------------------------------------------------------------------------- */

export const mockCustomers: CustomerNode[] = [
  {
    id: 'cust-1',
    email: 'marie.dupont@email.fr',
    username: 'marie_d',
    role: UserRole.CUSTOMER,
    isVerified: true,
    accountStatus: UserAccountStatus.ACTIVE,
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2025-11-20T10:00:00Z',
    orderCount: 3,
    profile: {
      id: 'p1',
      phoneNumber: '+33 6 12 34 56 78',
      shopName: 'Boutique Marie',
      address: '12 Rue de la Paix',
      city: 'Paris',
      postalCode: '75002',
      mapsUrl: 'https://www.google.com/maps?q=12+Rue+de+la+Paix+Paris&output=embed',
      legalVerificationStatus: UserLegalVerificationStatus.APPROVED,
      createdAt: '2025-01-15T10:00:00Z',
      updatedAt: '2025-11-20T10:00:00Z'
    }
  },
  {
    id: 'cust-2',
    email: 'jean.martin@email.fr',
    username: 'jeanm',
    role: UserRole.CUSTOMER,
    isVerified: true,
    accountStatus: UserAccountStatus.ACTIVE,
    createdAt: '2025-02-20T14:30:00Z',
    updatedAt: '2025-12-01T14:30:00Z',
    orderCount: 2,
    profile: {
      id: 'p2',
      phoneNumber: '+33 6 98 76 54 32',
      shopName: 'Épicerie Martin',
      address: '45 Avenue Victor Hugo',
      city: 'Lyon',
      postalCode: '69002',
      mapsUrl: 'https://www.google.com/maps?q=45+Avenue+Victor+Hugo+Lyon&output=embed',
      legalVerificationStatus: UserLegalVerificationStatus.APPROVED,
      createdAt: '2025-02-20T14:30:00Z',
      updatedAt: '2025-12-01T14:30:00Z'
    }
  },
  {
    id: 'cust-3',
    email: 'sophie.bernard@email.fr',
    username: 'sophieb',
    role: UserRole.CUSTOMER,
    isVerified: false,
    accountStatus: UserAccountStatus.INACTIVE,
    createdAt: '2025-03-10T09:15:00Z',
    updatedAt: '2025-10-15T09:15:00Z',
    orderCount: 1,
    profile: {
      id: 'p3',
      phoneNumber: '+33 6 55 44 33 22',
      shopName: 'Café du Port',
      address: '8 Boulevard Haussmann',
      city: 'Marseille',
      postalCode: '13001',
      mapsUrl: '',
      legalVerificationStatus: UserLegalVerificationStatus.PENDING,
      createdAt: '2025-03-10T09:15:00Z',
      updatedAt: '2025-10-15T09:15:00Z'
    }
  },
  {
    id: 'cust-4',
    email: 'lucas.moreau@email.fr',
    username: 'lucasm',
    role: UserRole.CUSTOMER,
    isVerified: true,
    accountStatus: UserAccountStatus.ACTIVE,
    createdAt: '2025-04-05T11:45:00Z',
    updatedAt: '2025-11-30T11:45:00Z',
    orderCount: 2,
    profile: {
      id: 'p4',
      phoneNumber: '+33 6 11 22 33 44',
      shopName: 'Lucas Sport',
      address: '23 Rue du Commerce',
      city: 'Bordeaux',
      postalCode: '33000',
      mapsUrl: 'https://www.google.com/maps?q=23+Rue+du+Commerce+Bordeaux&output=embed',
      legalVerificationStatus: UserLegalVerificationStatus.APPROVED,
      createdAt: '2025-04-05T11:45:00Z',
      updatedAt: '2025-11-30T11:45:00Z'
    }
  },
  {
    id: 'cust-5',
    email: 'camille.leroy@email.fr',
    username: 'camille_l',
    role: UserRole.CUSTOMER,
    isVerified: false,
    accountStatus: UserAccountStatus.ACTIVE,
    createdAt: '2025-05-18T16:00:00Z',
    updatedAt: '2025-12-10T16:00:00Z',
    orderCount: 1,
    profile: {
      id: 'p5',
      phoneNumber: '+33 6 77 88 99 00',
      shopName: 'Atelier Camille',
      address: '56 Rue de la Liberté',
      city: 'Toulouse',
      postalCode: '31000',
      mapsUrl: 'https://www.google.com/maps?q=56+Rue+de+la+Liberté+Toulouse&output=embed',
      legalVerificationStatus: UserLegalVerificationStatus.NOT_SUBMITTED,
      createdAt: '2025-05-18T16:00:00Z',
      updatedAt: '2025-12-10T16:00:00Z'
    }
  }
];

/* -------------------------------------------------------------------------- */
/*                           Mock Internal Users                              */
/* -------------------------------------------------------------------------- */

export const mockInternalUsers: User[] = [
  {
    id: 'usr-1',
    email: 'admin@stockup.fr',
    username: 'admin',
    role: UserRole.ADMIN,
    isVerified: true,
    accountStatus: UserAccountStatus.ACTIVE,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 'usr-2',
    email: 'support@stockup.fr',
    username: 'support1',
    role: UserRole.SUPPORT,
    isVerified: true,
    accountStatus: UserAccountStatus.ACTIVE,
    createdAt: '2024-06-15T10:00:00Z',
    updatedAt: '2024-06-15T10:00:00Z'
  },
  {
    id: 'usr-3',
    email: 'support2@stockup.fr',
    username: 'support2',
    role: UserRole.SUPPORT,
    isVerified: true,
    accountStatus: UserAccountStatus.INACTIVE,
    createdAt: '2024-09-01T08:00:00Z',
    updatedAt: '2024-09-01T08:00:00Z'
  }
];

/* -------------------------------------------------------------------------- */
/*                               Mock Orders                                  */
/* -------------------------------------------------------------------------- */

export const mockOrders: OrderNode[] = [
  {
    id: 'ORD-2025-001',
    orderNumber: 'ORD-2025-001',
    totalAmount: 439.98,
    status: OrderStatus.DELIVERED,
    internalNote: null,
    createdAt: new Date('2025-12-01T10:30:00Z'),
    itemCount: 2,
    username: 'marie_d'
  },
  {
    id: 'ORD-2025-002',
    orderNumber: 'ORD-2025-002',
    totalAmount: 289.0,
    status: OrderStatus.SHIPPED,
    internalNote: null,
    createdAt: new Date('2025-12-05T14:00:00Z'),
    itemCount: 1,
    username: 'jeanm'
  },
  {
    id: 'ORD-2025-003',
    orderNumber: 'ORD-2025-003',
    totalAmount: 328.0,
    status: OrderStatus.PENDING,
    internalNote: null,
    createdAt: new Date('2026-01-08T09:15:00Z'),
    itemCount: 2,
    username: 'sophieb'
  },
  {
    id: 'ORD-2025-004',
    orderNumber: 'ORD-2025-004',
    totalAmount: 79.5,
    status: OrderStatus.CONFIRMED,
    internalNote: null,
    createdAt: new Date('2026-02-12T11:45:00Z'),
    itemCount: 1,
    username: 'lucasm'
  },
  {
    id: 'ORD-2025-005',
    orderNumber: 'ORD-2025-005',
    totalAmount: 259.98,
    status: OrderStatus.CANCELLED,
    internalNote: null,
    createdAt: new Date('2026-02-20T16:00:00Z'),
    itemCount: 2,
    username: 'camille_l'
  },
  {
    id: 'ORD-2025-006',
    orderNumber: 'ORD-2025-006',
    totalAmount: 149.99,
    status: OrderStatus.PENDING,
    internalNote: null,
    createdAt: new Date('2026-03-01T08:30:00Z'),
    itemCount: 1,
    username: 'marie_d'
  },
  {
    id: 'ORD-2025-007',
    orderNumber: 'ORD-2025-007',
    totalAmount: 199.0,
    status: OrderStatus.REFUNDED,
    internalNote: null,
    createdAt: new Date('2026-03-05T10:00:00Z'),
    itemCount: 1,
    username: 'jeanm'
  }
];

/* -------------------------------------------------------------------------- */
/*                               Mock Reports                                 */
/* -------------------------------------------------------------------------- */

export const mockReports = [
  { id: 'rep-1', month: 'Février', year: 2026, generatedAt: '2026-03-01T06:00:00Z', status: 'generated' as const },
  { id: 'rep-2', month: 'Janvier', year: 2026, generatedAt: '2026-02-01T06:00:00Z', status: 'generated' as const },
  { id: 'rep-3', month: 'Décembre', year: 2025, generatedAt: '2026-01-01T06:00:00Z', status: 'generated' as const },
  { id: 'rep-4', month: 'Mars', year: 2026, generatedAt: null, status: 'generating' as const }
];

/* -------------------------------------------------------------------------- */
/*                             Mock Revenue Data                              */
/* -------------------------------------------------------------------------- */

export const mockRevenueData = [
  { month: 'Avr', revenue: 12400 },
  { month: 'Mai', revenue: 15800 },
  { month: 'Jun', revenue: 14200 },
  { month: 'Jul', revenue: 18900 },
  { month: 'Aoû', revenue: 16300 },
  { month: 'Sep', revenue: 21500 },
  { month: 'Oct', revenue: 19700 },
  { month: 'Nov', revenue: 24100 },
  { month: 'Déc', revenue: 28300 },
  { month: 'Jan', revenue: 22800 },
  { month: 'Fév', revenue: 26400 },
  { month: 'Mar', revenue: 31200 }
];

/* -------------------------------------------------------------------------- */
/*                           Mock Dashboard Stats                             */
/* -------------------------------------------------------------------------- */

export const mockDashboardStats = {
  totalRevenue: 231600,
  revenueTrend: 12.5,
  totalOrders: 847,
  ordersByStatus: {
    [OrderStatus.PENDING]: 23,
    [OrderStatus.CONFIRMED]: 45,
    [OrderStatus.SHIPPED]: 67,
    [OrderStatus.DELIVERED]: 689,
    [OrderStatus.CANCELLED]: 15,
    [OrderStatus.REFUNDED]: 8
  },
  activeCustomers: 1243,
  lowStockProducts: 3
};

/* -------------------------------------------------------------------------- */
/*                           Mock Calendar Events                             */
/* -------------------------------------------------------------------------- */

export const mockCalendarEvents: CalendarEvent[] = [
  {
    id: 'evt-1',
    title: 'Livraison commande #ORD-2025-001',
    type: 'DELIVERY',
    status: 'COMPLETED',
    startDate: daysFromNow(-5, 8),
    endDate: daysFromNow(-5, 12),
    allDay: false,
    metadata: { orderId: 'ORD-2025-001' }
  },
  {
    id: 'evt-2',
    title: 'Livraison commande #ORD-2025-002',
    type: 'DELIVERY',
    status: 'IN_PROGRESS',
    startDate: daysFromNow(0, 10),
    endDate: daysFromNow(0, 14),
    allDay: false,
    metadata: { orderId: 'ORD-2025-002' }
  },
  {
    id: 'evt-3',
    title: 'Livraison express Paris 16e',
    type: 'DELIVERY',
    status: 'PLANNED',
    startDate: daysFromNow(2, 9),
    endDate: daysFromNow(2, 11),
    allDay: false,
    metadata: { orderId: 'ORD-2025-003' }
  },
  {
    id: 'evt-4',
    title: 'Livraison groupée Bordeaux',
    type: 'DELIVERY',
    status: 'PLANNED',
    startDate: daysFromNow(5),
    endDate: daysFromNow(5, 17),
    allDay: false
  },
  {
    id: 'evt-5',
    title: 'Livraison commande #ORD-2025-006',
    type: 'DELIVERY',
    status: 'PLANNED',
    startDate: daysFromNow(8, 8),
    endDate: daysFromNow(8, 12),
    allDay: false,
    metadata: { orderId: 'ORD-2025-006' }
  },
  {
    id: 'evt-6',
    title: 'Livraison Marseille centre',
    type: 'DELIVERY',
    status: 'PLANNED',
    startDate: daysFromNow(12),
    endDate: daysFromNow(12, 16),
    allDay: false
  },
  {
    id: 'evt-7',
    title: 'Livraison commande #ORD-2025-007',
    type: 'DELIVERY',
    status: 'CANCELLED',
    startDate: daysFromNow(-2, 14),
    endDate: daysFromNow(-2, 18),
    allDay: false,
    metadata: { orderId: 'ORD-2025-007' }
  },
  {
    id: 'evt-8',
    title: 'Soldes de Printemps -20%',
    type: 'PROMOTION',
    status: 'IN_PROGRESS',
    startDate: daysFromNow(-3),
    endDate: daysFromNow(4),
    allDay: true,
    metadata: { promoCode: 'SPRING20', discountPercent: 20 }
  },
  {
    id: 'evt-9',
    title: 'Flash Sale Weekend Électronique',
    type: 'PROMOTION',
    status: 'PLANNED',
    startDate: daysFromNow(3),
    endDate: daysFromNow(5),
    allDay: true,
    metadata: { promoCode: 'FLASHELEC', discountPercent: 30 }
  },
  {
    id: 'evt-10',
    title: 'Offre fidélité -15%',
    type: 'PROMOTION',
    status: 'PLANNED',
    startDate: daysFromNow(7),
    endDate: daysFromNow(14),
    allDay: true,
    metadata: { promoCode: 'FIDELE15', discountPercent: 15 }
  },
  {
    id: 'evt-11',
    title: 'Promo rentrée sport',
    type: 'PROMOTION',
    status: 'PLANNED',
    startDate: daysFromNow(15),
    endDate: daysFromNow(22),
    allDay: true,
    metadata: { promoCode: 'SPORT25', discountPercent: 25 }
  },
  {
    id: 'evt-12',
    title: 'Vente privée VIP',
    type: 'PROMOTION',
    status: 'COMPLETED',
    startDate: daysFromNow(-8),
    endDate: daysFromNow(-6),
    allDay: true,
    metadata: { promoCode: 'VIP40', discountPercent: 40 }
  },
  {
    id: 'evt-13',
    title: 'Code promo newsletter',
    type: 'PROMOTION',
    status: 'PLANNED',
    startDate: daysFromNow(10),
    endDate: daysFromNow(17),
    allDay: true,
    metadata: { promoCode: 'NEWS10', discountPercent: 10 }
  },
  {
    id: 'evt-14',
    title: 'Black Friday anticipé',
    type: 'PROMOTION',
    status: 'PLANNED',
    startDate: daysFromNow(25),
    endDate: daysFromNow(28),
    allDay: true,
    metadata: { promoCode: 'BF50', discountPercent: 50 }
  },
  {
    id: 'evt-15',
    title: 'Réapprovisionnement Casques Bluetooth',
    type: 'DELIVERY',
    status: 'COMPLETED',
    startDate: daysFromNow(-4, 7),
    endDate: daysFromNow(-4, 10),
    allDay: false,
    metadata: { productId: 'prod-1', targetStock: 100 }
  },
  {
    id: 'evt-16',
    title: 'Restockage Chargeurs USB-C',
    type: 'DELIVERY',
    status: 'IN_PROGRESS',
    startDate: daysFromNow(1, 8),
    endDate: daysFromNow(1, 12),
    allDay: false,
    metadata: { productId: 'prod-7', targetStock: 200 }
  },
  {
    id: 'evt-17',
    title: 'Réappro Lampes Design',
    type: 'DELIVERY',
    status: 'PLANNED',
    startDate: daysFromNow(6, 9),
    endDate: daysFromNow(6, 14),
    allDay: false,
    metadata: { productId: 'prod-3', targetStock: 50 }
  },
  {
    id: 'evt-18',
    title: 'Restockage Montres Connectées',
    type: 'DELIVERY',
    status: 'PLANNED',
    startDate: daysFromNow(9, 7),
    endDate: daysFromNow(9, 11),
    allDay: false,
    metadata: { productId: 'prod-5', targetStock: 75 }
  },
  {
    id: 'evt-19',
    title: 'Réappro Vestes Cuir Milano',
    type: 'DELIVERY',
    status: 'PLANNED',
    startDate: daysFromNow(14, 8),
    endDate: daysFromNow(14, 15),
    allDay: false,
    metadata: { productId: 'prod-2', targetStock: 30 }
  },
  {
    id: 'evt-20',
    title: 'Restockage Coussins Velours',
    type: 'DELIVERY',
    status: 'PLANNED',
    startDate: daysFromNow(18, 10),
    endDate: daysFromNow(18, 13),
    allDay: false,
    metadata: { productId: 'prod-8', targetStock: 150 }
  }
];

/* -------------------------------------------------------------------------- */
/*                               Mock Promos                                  */
/* -------------------------------------------------------------------------- */

export const mockPromos: DiscountNode[] = [
  {
    id: 'promo-1',
    name: 'Soldes de Printemps',
    discountType: DiscountType.PERCENTAGE,
    discountValue: 20,
    startDate: daysFromNow(-3),
    endDate: daysFromNow(4),
    isDisabled: false,
    createdAt: daysFromNow(-10),
    updatedAt: daysFromNow(-3),
    status: DiscountStatus.ACTIVE,
    productCount: 2,
    products: [],
    categories: []
  },
  {
    id: 'promo-2',
    name: 'Flash Électronique',
    discountType: DiscountType.PERCENTAGE,
    discountValue: 30,
    startDate: daysFromNow(3),
    endDate: daysFromNow(5),
    isDisabled: false,
    createdAt: daysFromNow(-2),
    updatedAt: daysFromNow(-2),
    status: DiscountStatus.SCHEDULED,
    productCount: 3,
    products: [],
    categories: []
  },
  {
    id: 'promo-3',
    name: 'Fidélité -15€',
    discountType: DiscountType.AMOUNT,
    discountValue: 15,
    startDate: daysFromNow(-15),
    endDate: daysFromNow(-5),
    isDisabled: false,
    createdAt: daysFromNow(-20),
    updatedAt: daysFromNow(-5),
    status: DiscountStatus.EXPIRED,
    productCount: 0,
    products: [],
    categories: []
  },
  {
    id: 'promo-4',
    name: 'Rentrée Sport',
    discountType: DiscountType.PERCENTAGE,
    discountValue: 25,
    startDate: daysFromNow(15),
    endDate: daysFromNow(22),
    isDisabled: true,
    createdAt: daysFromNow(-1),
    updatedAt: daysFromNow(-1),
    status: DiscountStatus.SCHEDULED,
    productCount: 1,
    products: [],
    categories: []
  }
];
