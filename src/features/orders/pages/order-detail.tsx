/* -------------------------------------------------------------------------- */
/*                                   Dependencies                             */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { useParams } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowLeft,
  ExternalLink,
  MapPin,
  Pencil,
  Phone,
  Printer,
  ShieldAlert,
  ShieldCheck,
  Store,
  Truck,
  User,
  LocateFixed,
  ReceiptText
} from 'lucide-react';
import { Button } from '@shared/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@shared/components/ui/avatar';
import { Loader } from '@shared/components/ui/loader';
import { OrderLifecycle } from '../components/order-lifecycle';
import { OrderStatusDrawer } from '../components/order-status-drawer';
import { useGetOrderById } from '../api/get-order';
import { useStore } from '@shared/store';
import { router } from '@shared/provider/RouterProvider';
import { formatCurrency } from '@shared/helpers/convert-price-to-currency-fomat';
import { getLocalizedText } from '@shared/helpers/translate-to-local-language';
import fallback from '@assets/fallback.svg';
import { toGoogleMapsEmbedUrl } from '@shared/helpers/transform-mapsUrl-embaded';

/* -------------------------------------------------------------------------- */
/*                                Component                                   */
/* -------------------------------------------------------------------------- */

export function OrderDetailPage() {
  const { orderId } = useParams({ from: '/_private/orders/$orderId/' });
  const { i18n } = useTranslation();
  const { openDrawer, closeDrawer, drawer } = useStore();

/******************************* HOOKS ******************************* */
  const { data, isPending } = useGetOrderById({ orderId });
  const order = data?.data;


  if (isPending) return <Loader />;
  if (!order) return null;

  const { customer, items, summary } = order;
  const orderNode = {
    id: order.id,
    orderNumber: order.orderNumber,
    status: order.status,
    internalNote: order.internalNote,
    totalAmount: summary.totalAmount,
    itemCount: summary.itemCount,
    username: customer.username,
    createdAt: order.createdAt
  };

/********************************* HANDLERS ******************************* */

  const handleBack = () => router.navigate({ to: '/orders' });
  const handleOpenStatusDrawer = () =>
    openDrawer(`orderStatusDrawer-${order.id}`);
  const handleViewCustomer = () =>
    router.navigate({ to: `/customers/${customer.id}` });
  const handlePrint = (mode: 'a4' | 'thermal') => {
    const styleId = 'stockup-print-page-size';
    const existing = document.getElementById(styleId);
    existing?.remove();

    const style = document.createElement('style');
    style.id = styleId;
    style.textContent =
      mode === 'thermal'
        ? '@media print { @page { size: 80mm auto; margin: 4mm; } }'
        : '@media print { @page { size: A4; margin: 14mm; } }';
    document.head.appendChild(style);
    document.documentElement.dataset.printMode = mode;

    const cleanupPrintMode = () => {
      style.remove();
      delete document.documentElement.dataset.printMode;
      window.removeEventListener('afterprint', cleanupPrintMode);
      window.removeEventListener('focus', cleanupPrintMode);
      window.clearTimeout(cleanupFallbackId);
    };
    const cleanupFallbackId = window.setTimeout(cleanupPrintMode, 60_000);

    window.addEventListener('afterprint', cleanupPrintMode, { once: true });
    window.addEventListener('focus', cleanupPrintMode, { once: true });
    window.setTimeout(() => window.print(), 0);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      {/* ── Header ── */}
      <div className="flex items-center gap-3 mb-5">
        <Button
          size="icon"
          className="text-(--muted-foreground) hover:text-(--foreground)"
          onClick={handleBack}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-heading font-bold leading-tight">
            {order.orderNumber}
          </h1>
          <p className="text-xs text-(--muted-foreground)">
            {new Date(order.createdAt).toLocaleDateString(i18n.language, {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </p>
        </div>
        <Button
          variant="outline"
          className="rounded-full gap-1.5"
          onClick={() => handlePrint('a4')}
        >
          <Printer className="h-3.5 w-3.5" />
          {i18n.t('orders.printA4')}
        </Button>
        <Button
          variant="outline"
          className="rounded-full gap-1.5"
          onClick={() => handlePrint('thermal')}
        >
          <ReceiptText className="h-3.5 w-3.5" />
          {i18n.t('orders.printThermal')}
        </Button>
        <Button
          className="gradient-primary text-white rounded-full shadow-amber gap-1.5"
          onClick={handleOpenStatusDrawer}
        >
          <Pencil className="h-3.5 w-3.5" />
          {i18n.t('common.edit')}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {/* Customer info card */}
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-4 text-sm font-semibold text-(--foreground)">
            <User className="h-4 w-4 text-(--primary)" />
            <span className="flex-1">{i18n.t('orders.customerInfo')}</span>
            <button
              type="button"
              onClick={handleViewCustomer}
              title={i18n.t('customers.viewProfile')}
              className="h-6 w-20 flex text-xs items-center justify-center rounded-md border border-(--border) bg-(--accent) text-(--muted-foreground) hover:border-(--primary) hover:text-(--primary) transition-all"
            >
              {i18n.t('customers.viewProfile')}
            </button>
          </div>

          <div className="flex items-center gap-3 mb-3">
            <Avatar className="h-11 w-11 shrink-0">
              <AvatarImage src={customer.userImageUrl} alt={customer.username} />
              <AvatarFallback className="gradient-primary text-sm font-bold">
                {customer.username.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <p className="font-semibold text-(--foreground) truncate">
                  @{customer.username}
                </p>
                {customer.isVerified ? (
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-(--primary)/15 text-(--primary)">
                    <ShieldCheck className="h-3 w-3" />
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-(--muted) text-(--muted-foreground)">
                    <ShieldAlert className="h-3 w-3" />{' '}
                    {i18n.t('customers.unverified')}
                  </span>
                )}
              </div>
              {customer.shopName && (
                <p className="text-xs text-(--muted-foreground) flex items-center gap-1 mt-0.5">
                  <Store className="h-3 w-3" /> {customer.shopName}
                </p>
              )}
            </div>
          </div>

          <div className="border-t border-(--border) pt-3 flex items-center gap-2 text-sm">
            <Phone className="h-3.5 w-3.5 text-(--muted-foreground)" />
            <span className="text-(--foreground)">{customer.phoneNumber}</span>
          </div>
        </div>

        {/* Shipping info card */}
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-4 text-sm font-semibold text-(--foreground)">
            <Truck className="h-4 w-4 text-(--primary)" />
            {i18n.t('orders.shippingInfo')}
          </div>

          <div className="flex gap-3">
            {/* Left: address details */}
            <div className="flex-1 space-y-4 min-w-0">
              {customer.address ? (
                <div className="flex items-start gap-2">
                  <MapPin className="h-3.5 w-3.5 text-(--muted-foreground) mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wide text-(--muted-foreground)">
                      {i18n.t('customers.address')}
                    </p>
                    <p className="text-sm text-(--foreground) wrap-break-word">
                      {customer.address}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-sm text-(--muted-foreground) italic">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />{' '}
                  {i18n.t('orders.noAddress')}
                </div>
              )}

              {(customer.city || customer.postalCode) && (
                <div className="flex items-start gap-2">
                  <LocateFixed className="h-3.5 w-3.5 text-(--muted-foreground) mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wide text-(--muted-foreground)">
                      {i18n.t('customers.city')} / {i18n.t('customers.postalCode')}
                    </p>
                    <p className="text-sm text-(--foreground)">
                      {[customer.city, customer.postalCode]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Right: map */}
            <div className="w-50 h-22  border  shrink-0 rounded-md overflow-hidden relative">
              {customer.mapsUrl && toGoogleMapsEmbedUrl(customer.mapsUrl) ? (
                <iframe
                  src={toGoogleMapsEmbedUrl(customer.mapsUrl)!}
                  style={{ width: '100%', height: '100%', border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="map"
                />
              ) : (
                <div className="flex flex-col items-center justify-center gap-1.5 h-full text-center p-2">
                  <MapPin className="h-6 w-6 text-(--muted-foreground) opacity-30" />
                  <p className="text-[10px] text-(--muted-foreground)">
                    {i18n.t('customers.noMapUrl')}
                  </p>
                </div>
              )}

              {customer.mapsUrl && toGoogleMapsEmbedUrl(customer.mapsUrl) && (
                <a
                  href={customer.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="absolute top-1.5 right-1.5 flex items-center justify-center rounded-md transition-opacity opacity-80 hover:opacity-100"
                  style={{
                    width: 22,
                    height: 22,
                    background: 'rgba(255,255,255,0.95)',
                    border: '1px solid rgba(0,0,0,0.1)',
                    color: 'var(--foreground)',
                    backdropFilter: 'blur(4px)',
                    textDecoration: 'none'
                  }}
                  title={i18n.t('customers.openInMaps')}
                >
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Lifecycle */}
        <div className="glass-card p-5 flex flex-col">
          <div className="flex items-center gap-2 mb-4 text-sm font-semibold text-(--foreground)">
            <Activity className="h-4 w-4 text-(--primary)" />
            {i18n.t('orders.lifecycle')}
          </div>
          <div className="flex-1 flex items-center justify-center">
            <OrderLifecycle status={order.status} />
          </div>
        </div>
      </div>

      <div
        style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 20 }}
        className="max-lg:grid-cols-1! items-start"
      >
        {/* ── Left column: Items ── */}
        <div className="glass-card overflow-hidden">
          <div className="px-6 py-4 border-b border-(--border)">
            <p className="text-[10px] font-semibold uppercase tracking-[1px] text-(--muted-foreground)">
              {i18n.t('orders.items')} ({summary.itemCount})
            </p>
          </div>
          <div className="divide-y divide-(--border) max-h-105 overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-(--border) [&::-webkit-scrollbar-thumb:hover]:bg-(--muted-foreground)/40">
            {items.map((item) => {
              const productName = getLocalizedText({
                text: item.product.displayProductName,
                language: i18n.language
              });
              const imgSrc = item.product.images?.[0] ?? fallback;
              const hasDiscount = item.discountAmountPerUnit > 0;

              return (
                <div
                  key={item.id}
                  className="flex items-center gap-4 px-6 py-4"
                >
                  <img
                    src={imgSrc}
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = fallback;
                    }}
                    alt={productName}
                    className="h-14 w-14 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {productName}
                    </p>
                    <p className="text-xs text-(--muted-foreground) mt-0.5">
                      {i18n.t('orders.qty')}: {item.quantity}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      {hasDiscount ? (
                        <>
                          <span className="text-xs line-through text-(--muted-foreground)">
                            {formatCurrency(item.unitPrice)}
                          </span>
                          <span className="text-sm font-semibold text-(--primary)">
                            {formatCurrency(item.unitPriceAfterDiscount)}
                          </span>
                          <span className="text-[10px] bg-(--primary)/10 text-(--primary) rounded px-1 py-0.5 font-medium">
                            -{formatCurrency(item.discountAmountPerUnit)}
                          </span>
                        </>
                      ) : (
                        <span className="text-sm font-semibold">
                          {formatCurrency(item.unitPrice)}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-bold">
                      {formatCurrency(item.subtotalAfterDiscount)}
                    </p>
                    {hasDiscount && (
                      <p className="text-xs line-through text-(--muted-foreground)">
                        {formatCurrency(item.subtotalOriginal)}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* ── Order Summary ── */}
          <div className="px-6 py-4 border-t border-(--border) space-y-2">
            <div className="flex justify-between text-sm text-(--muted-foreground)">
              <span>{i18n.t('orders.subtotal')}</span>
              <span>{formatCurrency(summary.totalOriginal)}</span>
            </div>
            {summary.totalDiscount > 0 && (
              <div className="flex justify-between text-sm text-(--primary)">
                <span>{i18n.t('orders.discount')}</span>
                <span>-{formatCurrency(summary.totalDiscount)}</span>
              </div>
            )}
            <div className="flex justify-between text-base font-bold border-t border-(--border) pt-2 mt-2">
              <span>{i18n.t('orders.total')}</span>
              <span>{formatCurrency(summary.totalAmount)}</span>
            </div>
          </div>
        </div>
      </div>

      <OrderStatusDrawer
        open={drawer === `orderStatusDrawer-${order.id}`}
        onClose={closeDrawer}
        order={orderNode}
      />

      <section className="order-print-sheet print-only">
        <header className="order-print-header">
          <div>
            <p className="order-print-brand">StockUp</p>
            <h1>{order.orderNumber}</h1>
          </div>
          <div className="order-print-meta">
            <p>
              {i18n.t('orders.status')}: {order.status}
            </p>
            <p>
              {i18n.t('orders.date')}:{' '}
              {new Date(order.createdAt).toLocaleString(i18n.language)}
            </p>
          </div>
        </header>

        <div className="order-print-grid">
          <section>
            <h2>{i18n.t('orders.customerInfo')}</h2>
            <p>@{customer.username}</p>
            {customer.shopName && <p>{customer.shopName}</p>}
            <p>{customer.phoneNumber}</p>
            {customer.address && <p>{customer.address}</p>}
            {[customer.city, customer.postalCode].filter(Boolean).length > 0 && (
              <p>
                {[customer.city, customer.postalCode].filter(Boolean).join(' ')}
              </p>
            )}
          </section>
          <section>
            <h2>{i18n.t('orders.dates')}</h2>
            <p>
              {i18n.t('orders.createdAt')}:{' '}
              {new Date(order.createdAt).toLocaleString(i18n.language)}
            </p>
            <p>
              {i18n.t('orders.updatedAt')}:{' '}
              {new Date(order.updatedAt).toLocaleString(i18n.language)}
            </p>
          </section>
        </div>

        <table className="order-print-table">
          <thead>
            <tr>
              <th>{i18n.t('products.name')}</th>
              <th>{i18n.t('orders.qty')}</th>
              <th>{i18n.t('orders.unitPrice')}</th>
              <th>{i18n.t('orders.total')}</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => {
              const productName = getLocalizedText({
                text: item.product.displayProductName,
                language: i18n.language
              });
              return (
                <tr key={item.id}>
                  <td>{productName}</td>
                  <td>{item.quantity}</td>
                  <td>{formatCurrency(item.unitPriceAfterDiscount)}</td>
                  <td>{formatCurrency(item.subtotalAfterDiscount)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <footer className="order-print-summary">
          <p>
            <span>{i18n.t('orders.subtotal')}</span>
            <strong>{formatCurrency(summary.totalOriginal)}</strong>
          </p>
          <p>
            <span>{i18n.t('orders.discount')}</span>
            <strong>-{formatCurrency(summary.totalDiscount)}</strong>
          </p>
          <p className="order-print-total">
            <span>{i18n.t('orders.total')}</span>
            <strong>{formatCurrency(summary.totalAmount)}</strong>
          </p>
        </footer>
      </section>

      <section className="order-thermal-print-sheet print-only">
        <header className="order-thermal-header">
          <p className="order-print-brand">StockUp</p>
          <h1>{order.orderNumber}</h1>
          <p>{new Date(order.createdAt).toLocaleString(i18n.language)}</p>
          <p>
            {i18n.t('orders.status')}: {order.status}
          </p>
        </header>

        <section className="order-thermal-section">
          <p>@{customer.username}</p>
          {customer.shopName && <p>{customer.shopName}</p>}
          <p>{customer.phoneNumber}</p>
          {customer.address && <p>{customer.address}</p>}
        </section>

        <table className="order-thermal-table">
          <thead>
            <tr>
              <th>{i18n.t('products.name')}</th>
              <th>{i18n.t('orders.qty')}</th>
              <th>{i18n.t('orders.total')}</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => {
              const productName = getLocalizedText({
                text: item.product.displayProductName,
                language: i18n.language
              });
              return (
                <tr key={item.id}>
                  <td>
                    <span>{productName}</span>
                    <small>{formatCurrency(item.unitPriceAfterDiscount)}</small>
                  </td>
                  <td>{item.quantity}</td>
                  <td>{formatCurrency(item.subtotalAfterDiscount)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <footer className="order-thermal-summary">
          <p>
            <span>{i18n.t('orders.subtotal')}</span>
            <strong>{formatCurrency(summary.totalOriginal)}</strong>
          </p>
          <p>
            <span>{i18n.t('orders.discount')}</span>
            <strong>-{formatCurrency(summary.totalDiscount)}</strong>
          </p>
          <p className="order-print-total">
            <span>{i18n.t('orders.total')}</span>
            <strong>{formatCurrency(summary.totalAmount)}</strong>
          </p>
        </footer>
      </section>
    </motion.div>
  );
}

export default OrderDetailPage;
