/* ************************************************************************** */
/*                        Analytics Report Service                            */
/* ************************************************************************** */

import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Groq from 'groq-sdk';
import { v2 as cloudinary } from 'cloudinary';
import { Readable } from 'stream';
import { DatabaseService } from 'src/database/database.service';
import { DashboardService } from 'src/features/dashboard/dashboard.service';
import { MailService } from 'src/common/modules/mail/mail.service';
import { buildAnalyticsPrompt } from './analytics-report.prompt';
import { generatePdf } from './analytics-report.pdf';
import { Role } from 'src/utils/enums';

/* -------------------------------------------------------------------------- */
/*                               Service                                      */
/* -------------------------------------------------------------------------- */

@Injectable()
export class AnalyticsReportService {
  private readonly logger = new Logger(AnalyticsReportService.name);
  private readonly groq: Groq;

  constructor(
    private readonly databaseService: DatabaseService,
    private readonly dashboardService: DashboardService,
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
  /*                            Main Entry Point                              */
  /* ======================================================================= */

  async generate(month: number, year: number) {
    this.logger.log(`Generating analytics report for ${month}/${year}...`);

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
      markdownSummary: report.markdownSummary,
      generatedAt: report.generatedAt.toISOString(),
    };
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
      promoKpis,
      promoStats,
    ] = await Promise.all([
      this.dashboardService.getOverviewKpis(month, year),
      this.dashboardService.getOrderKpis(month, year),
      this.dashboardService.getOrdersByStatus(month, year),
      this.dashboardService.getOrdersTrend(month, year),
      this.dashboardService.getRevenueChart(month, year),
      this.dashboardService.getOrdersByRegion(month, year),
      this.dashboardService.getOrdersRushHours(month, year),
      this.dashboardService.getCustomerKpis(month, year),
      this.dashboardService.getCustomerTrend(month, year),
      this.dashboardService.getCustomerGeoDistribution(month, year),
      this.dashboardService.getTopCustomersBySpending(month, year),
      this.dashboardService.getInactiveCustomers(month, year),
      this.dashboardService.getProductKpis(month, year),
      this.dashboardService.getTopProducts(20, month, year),
      this.dashboardService.getCategorySales(month, year),
      this.dashboardService.getStockRotation(month, year),
      this.dashboardService.getStockPanel(),
      this.dashboardService.getStockAlerts(),
      this.dashboardService.getDeadStockList(month, year),
      this.dashboardService.getPromoKpis(month, year),
      this.dashboardService.getPromoStats(month, year),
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
      promoKpis,
      promoStats,
    };
  }

  /* ======================================================================= */
  /*                        Step 2 — Call Gemini                             */
  /* ======================================================================= */

  private trimDataForLLM(
    data: Record<string, unknown>,
  ): Record<string, unknown> {
    const trim = <T>(arr: T[] | undefined, n: number): T[] =>
      Array.isArray(arr) ? arr.slice(0, n) : [];

    return {
      ...data,
      topProducts: trim(data.topProducts as unknown[], 10),
      inactiveCustomers: trim(data.inactiveCustomers as unknown[], 10),
      topCustomers: trim(data.topCustomers as unknown[], 8),
      deadStockList: trim(data.deadStockList as unknown[], 10),
      ordersTrend: trim(data.ordersTrend as unknown[], 12),
      customerTrend: trim(data.customerTrend as unknown[], 12),
      revenueChart: trim(data.revenueChart as unknown[], 12),
      ordersRushHours: trim(data.ordersRushHours as unknown[], 12),
    };
  }

  private async callGroq(
    data: Record<string, unknown>,
    month: number,
    year: number,
  ): Promise<string> {
    const trimmed = this.trimDataForLLM(data);
    const prompt = buildAnalyticsPrompt(trimmed, month, year);

    const completion = await this.groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
      max_tokens: 7000,
    });

    return completion.choices[0]?.message?.content ?? '';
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
      const publicId = `analytics-reports/report-${year}-${String(month).padStart(2, '0')}.pdf`;

      const uploadStream = cloudinary.uploader.upload_stream(
        { resource_type: 'auto', public_id: publicId, overwrite: true },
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
  /*                         List Reports                                    */
  /* ======================================================================= */

  async listReports() {
    const reports = await this.databaseService.analyticsReport.findMany({
      orderBy: [{ year: 'desc' }, { month: 'desc' }],
      select: {
        id: true,
        month: true,
        year: true,
        pdfUrl: true,
        markdownSummary: true,
        generatedAt: true,
      },
    });

    return {
      items: reports.map((r) => ({
        ...r,
        generatedAt: r.generatedAt.toISOString(),
      })),
    };
  }
}
