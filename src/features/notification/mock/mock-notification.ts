import { Notification } from "@shared/types/notification";

function hoursAgo(hours: number): string {
  const d = new Date();
  d.setHours(d.getHours() - hours);
  return d.toISOString();
}

export const mockNotifications: Notification[] = [
  {
    id: 'n1',
    type: 'ORDER_NEW',
    title: 'Nouvelle commande',
    message: 'Commande #ORD-2025-006 de Marie Dupont — 149,99 €',
    isRead: false,
    createdAt: hoursAgo(0.1),
    metadata: { orderId: 'ORD-2025-006' }
  },
  {
    id: 'n2',
    type: 'STOCK_LOW',
    title: 'Stock bas',
    message: 'Montre Connectée ProFit — seulement 3 unités restantes',
    isRead: false,
    createdAt: hoursAgo(1),
    metadata: { productId: 'prod-5' }
  },
  {
    id: 'n3',
    type: 'ORDER_CANCELLED',
    title: 'Commande annulée',
    message: 'Commande #ORD-2025-005 annulée par Camille Leroy',
    isRead: false,
    createdAt: hoursAgo(3),
    metadata: { orderId: 'ORD-2025-005' }
  },
  {
    id: 'n4',
    type: 'REPORT_READY',
    title: 'Rapport prêt',
    message: 'Le rapport de Février 2026 est disponible au téléchargement',
    isRead: true,
    createdAt: hoursAgo(12),
    metadata: { reportId: 'rep-1' }
  },
  {
    id: 'n5',
    type: 'ORDER_NEW',
    title: 'Nouvelle commande',
    message: 'Commande #ORD-2025-004 de Lucas Moreau — 79,50 €',
    isRead: true,
    createdAt: hoursAgo(24),
    metadata: { orderId: 'ORD-2025-004' }
  },
  {
    id: 'n6',
    type: 'STOCK_LOW',
    title: 'Rupture de stock',
    message: 'Lampe Design Scandinave — stock épuisé',
    isRead: true,
    createdAt: hoursAgo(48),
    metadata: { productId: 'prod-3' }
  },
  {
    id: 'n7',
    type: 'USER_BLOCKED',
    title: 'Client bloqué',
    message: 'Sophie Bernard a été bloquée pour activité suspecte',
    isRead: true,
    createdAt: hoursAgo(72),
    metadata: { userId: 'cust-3' }
  }
];
