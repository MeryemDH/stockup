/* ************************************************************************** */
/*                        Analytics Report Service                            */
/* ************************************************************************** */

import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { ConfigService } from '@nestjs/config';
import Groq from 'groq-sdk';
import { v2 as cloudinary } from 'cloudinary';
import { Readable } from 'stream';
import { DatabaseService } from 'src/database/database.service';
import { OverviewDashboardService } from 'src/features/dashboard/overview-dashboard.service';
import { ProductDashboardService } from 'src/features/dashboard/product-dashboard.service';
import { OrderDashboardService } from 'src/features/dashboard/order-dashboard.service';
import { CustomerDashboardService } from 'src/features/dashboard/customer-dashboard.service';
import { MailService } from 'src/common/modules/mail/mail.service';
import { AppException } from 'src/common/exceptions/app.exception';
import { ERRORS } from 'src/utils/constants/error-message.constant';
import { buildPageInfo } from 'src/utils/helpers/build-page-info.helper';
import { buildAnalyticsPrompt } from './analytics-report.prompt';
import { generatePdf } from './analytics-report.pdf';
import { Role } from 'src/utils/enums';
import { AnalyticsReportListDto } from './dto/responses/analytics-report.dto';
import { DeleteResponseDto } from 'src/common/dto/responses/delete.dto';

/* -------------------------------------------------------------------------- */
/*                               Service                                      */
/* -------------------------------------------------------------------------- */

@Injectable()
export class AnalyticsReportService {
  private readonly logger = new Logger(AnalyticsReportService.name);
  private readonly groq: Groq;
  private readonly generating = new Set<string>();

  constructor(
    private readonly databaseService: DatabaseService,
    private readonly overviewDashboardService: OverviewDashboardService,
    private readonly productDashboardService: ProductDashboardService,
    private readonly orderDashboardService: OrderDashboardService,
    private readonly customerDashboardService: CustomerDashboardService,
    private readonly mailService: MailService,
    private readonly config: ConfigService,
  ) {
    this.groq = new Groq({
      apiKey: this.config.getOrThrow<string>('GROQ_API_KEY'),
    });

    cloudinary.config({
      cloud_name: this.config.getOrThrow<string>('CLOUDINARY_CLOUD_NAME'),
      api_key: this.config.getOrThrow<string>('CLOUDINARY_API_KEY'),
      api_secret: this.config.getOrThrow<string>('CLOUDINARY_API_SECRET'),
    });
  }

  /* ======================================================================= */
  /*                       Scheduled Monthly Generation                      */
  /* ======================================================================= */

  // Runs 23:45 on days 28-31; guard ensures it only fires on the actual last day of the month
  @Cron('45 23 28-31 * *', { timeZone: 'Africa/Tunis' })
  async generateScheduled() {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(now.getDate() + 1);
    if (tomorrow.getDate() !== 1) return; // not the last day of the month
    const month = now.getMonth() + 1;
    const year = now.getFullYear();
    this.logger.log(`[CRON] Auto-generating report for ${month}/${year}`);
    try {
      await this.generate(month, year);
    } catch (err) {
      this.logger.error(`[CRON] Report generation failed: ${String(err)}`);
    }
  }

  /* ======================================================================= */
  /*                            Main Entry Point                              */
  /* ======================================================================= */

  getGenerating(): { month: number; year: number }[] {
    return [...this.generating].map((key) => {
      const [y, m] = key.split('-').map(Number);
      return { year: y, month: m };
    });
  }

  async generate(month: number, year: number) {
    const key = `${year}-${month}`;
    this.generating.add(key);
    this.logger.log(`Generating analytics report for ${month}/${year}...`);

    try {
      const data = await this.collectData(month, year);
      this.logger.log('Data collected.');

      const markdown = await this.callGroq(data, month, year);
      this.logger.log('AI report generated.');

      const pdfBuffer = await generatePdf(markdown, month, year);
      this.logger.log('PDF generated.');

      const { url, publicId } = await this.uploadToCloudinary(
        pdfBuffer,
        month,
        year,
      );
      this.logger.log(`PDF uploaded: ${url}`);

      const report = await this.databaseService.analyticsReport.upsert({
        where: { month_year: { month, year } },
        create: {
          month,
          year,
          pdfUrl: url,
          cloudinaryId: publicId,
          markdownSummary: markdown,
        },
        update: {
          pdfUrl: url,
          cloudinaryId: publicId,
          markdownSummary: markdown,
          generatedAt: new Date(),
        },
      });
      this.logger.log('Report saved to DB.');

      await this.notifyAdmins(url, month, year);
      this.logger.log('Admins notified.');

      return {
        id: report.id,
        month: report.month,
        year: report.year,
        pdfUrl: report.pdfUrl,
        generatedAt: report.generatedAt.toISOString(),
      };
    } finally {
      this.generating.delete(key);
    }
  }

  /* ======================================================================= */
  /*                          Step 1 — Collect Data                          */
  /* ======================================================================= */

  private async collectData(month: number, year: number) {
    const [
      overviewKpis,
      orderKpis,
      ordersByStatus,
      ordersTrend,
      revenueChart,
      ordersByRegion,
      ordersRushHours,
      customerKpis,
      customerTrend,
      customerGeoDistribution,
      topCustomers,
      inactiveCustomers,
      productKpis,
      topProducts,
      categorySales,
      stockRotation,
      stockPanel,
      stockAlerts,
      deadStockList,
    ] = await Promise.all([
      this.overviewDashboardService.getOverviewKpis(month, year),
      this.orderDashboardService.getOrderKpis(month, year),
      this.orderDashboardService.getOrdersByStatus(month, year),
      this.orderDashboardService.getOrdersTrend(month, year),
      this.overviewDashboardService.getRevenueChart(month, year),
      this.orderDashboardService.getOrdersByRegion(month, year),
      this.orderDashboardService.getOrdersRushHours(month, year),
      this.customerDashboardService.getCustomerKpis(month, year),
      this.customerDashboardService.getCustomerTrend(month, year),
      this.customerDashboardService.getCustomerGeoDistribution(month, year),
      this.customerDashboardService.getTopCustomersBySpending(month, year),
      this.customerDashboardService.getInactiveCustomers(month, year),
      this.productDashboardService.getProductKpis(month, year),
      this.productDashboardService.getTopProducts(20, month, year),
      this.overviewDashboardService.getCategorySales(month, year),
      this.productDashboardService.getStockRotation(month, year),
      this.productDashboardService.getStockPanel(),
      this.productDashboardService.getStockAlerts(),
      this.productDashboardService.getDeadStockList(month, year),
    ]);

    return {
      overviewKpis,
      orderKpis,
      ordersByStatus,
      ordersTrend,
      revenueChart,
      ordersByRegion,
      ordersRushHours,
      customerKpis,
      customerTrend,
      customerGeoDistribution,
      topCustomers,
      inactiveCustomers,
      productKpis,
      topProducts,
      categorySales,
      stockRotation,
      stockPanel,
      stockAlerts,
      deadStockList,
    };
  }

  /* ======================================================================= */
  /*                        Step 2 — Call Groq                             */
  /* ======================================================================= */

  private trimDataForLLM(
    data: Record<string, unknown>,
  ): Record<string, unknown> {
    // Handles both direct arrays and { items: [...] } wrapper objects
    const trim = (val: unknown, n: number): unknown => {
      if (Array.isArray(val)) return val.slice(0, n);
      if (
        val &&
        typeof val === 'object' &&
        Array.isArray((val as Record<string, unknown>).items)
      ) {
        const wrapped = val as Record<string, unknown>;
        return { ...wrapped, items: (wrapped.items as unknown[]).slice(0, n) };
      }
      return val;
    };

    return {
      ...data,
      topProducts: trim(data.topProducts, 10),
      inactiveCustomers: trim(data.inactiveCustomers, 10),
      topCustomers: trim(data.topCustomers, 8),
      deadStockList: trim(data.deadStockList, 10),
      ordersTrend: trim(data.ordersTrend, 12),
      customerTrend: trim(data.customerTrend, 12),
      revenueChart: trim(data.revenueChart, 12),
      ordersRushHours: trim(data.ordersRushHours, 12),
    };
  }

  private async callGroq(
    data: Record<string, unknown>,
    month: number,
    year: number,
  ): Promise<string> {
    const trimmed = this.trimDataForLLM(data);
    this.logger.log(
      '=== DATA SENT TO LLM ===\n' + JSON.stringify(trimmed, null, 2),
    );
    const prompt = buildAnalyticsPrompt(trimmed, month, year);

    const models = [
      'llama-3.3-70b-versatile',
      'llama-3.1-8b-instant',
      'meta-llama/llama-4-scout-17b-16e-instruct',
    ];

    for (const model of models) {
      try {
        this.logger.log(`Trying model: ${model}`);
        const completion = await this.groq.chat.completions.create({
          model,
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.3,
          max_tokens: 7000,
        });
        return completion.choices[0]?.message?.content ?? '';
      } catch (err: unknown) {
        const groqErr = err as { status?: number; error?: { code?: string } };
        const shouldSkip =
          groqErr.status === 429 ||
          groqErr.status === 413 ||
          groqErr.error?.code === 'model_decommissioned';
        if (shouldSkip) {
          this.logger.warn(`Model ${model} unavailable, trying next...`);
          continue;
        }
        throw err;
      }
    }

    throw new Error('All Groq models are unavailable. Please retry later.');
  }

  /* ======================================================================= */
  /*                     Step 3 — Upload to Cloudinary                       */
  /* ======================================================================= */

  private uploadToCloudinary(
    buffer: Buffer,
    month: number,
    year: number,
  ): Promise<{ url: string; publicId: string }> {
    return new Promise((resolve, reject) => {
      const publicId = `analytics-reports/report-${year}-${String(month).padStart(2, '0')}`;

      const uploadStream = cloudinary.uploader.upload_stream(
        { resource_type: 'image', public_id: publicId, overwrite: true },
        (error, result) => {
          if (error || !result)
            return reject(error ?? new Error('Cloudinary upload failed'));
          resolve({ url: result.secure_url, publicId: result.public_id });
        },
      );

      Readable.from(buffer).pipe(uploadStream);
    });
  }

  /* ======================================================================= */
  /*                       Step 4 — Notify Admins                            */
  /* ======================================================================= */

  private async notifyAdmins(pdfUrl: string, month: number, year: number) {
    const monthName = new Date(year, month - 1, 1).toLocaleString('fr-FR', {
      month: 'long',
    });

    const admins = await this.databaseService.user.findMany({
      where: { role: Role.ADMIN, deletedAt: null },
      select: { email: true, username: true },
    });

    await Promise.all(
      admins
        .filter((a) => !!a.email)
        .map((admin) =>
          this.mailService.sendAnalyticsReportEmail(
            admin.username,
            admin.email!,
            pdfUrl,
            monthName,
            year,
          ),
        ),
    );
  }

  /* ======================================================================= */
  /*                         List Reports (paginated)                       */
  /* ======================================================================= */

  async listReports(
    page: number,
    limit: number,
    year?: number,
    month?: number,
    archived?: boolean,
  ): Promise<AnalyticsReportListDto> {
    const skip = (page - 1) * limit;

    const where = {
      ...(year !== undefined && { year }),
      ...(month !== undefined && { month }),
      deletedAt: archived ? { not: null } : null,
    };

    const [reports, total] = await Promise.all([
      this.databaseService.analyticsReport.findMany({
        where,
        orderBy: [{ year: 'desc' }, { month: 'desc' }],
        skip,
        take: limit,
        select: {
          id: true,
          month: true,
          year: true,
          pdfUrl: true,
          generatedAt: true,
        },
      }),
      this.databaseService.analyticsReport.count({ where }),
    ]);

    return {
      pageInfo: buildPageInfo(page, limit, total),
      nodes: reports.map((r) => ({
        id: r.id,
        month: r.month,
        year: r.year,
        pdfUrl: r.pdfUrl,
        generatedAt: r.generatedAt.toISOString(),
      })),
    };
  }

  /* ======================================================================= */
  /*                           Delete Report                                 */
  /* ======================================================================= */

  async deleteReport(id: string): Promise<DeleteResponseDto> {
    const report = await this.databaseService.analyticsReport.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!report) throw new AppException(ERRORS.report.notFound);

    await this.databaseService.analyticsReport.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    return { deletedCount: 1 };
  }
}
