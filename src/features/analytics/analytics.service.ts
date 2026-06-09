/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BigQuery } from '@google-cloud/bigquery';
import { AnalyticsCursorQueryDto } from './dto/requests/analytics-cursor-query.dto';
import { AnalyticsDateQueryDto } from './dto/requests/analytics-date-query.dto';
import { GetMobileResponseDto } from 'src/common/dto/responses/get-mobile-cursor-pagination.dto';
import { AppException } from 'src/common/exceptions/app.exception';
import { ERRORS } from 'src/utils/constants/error-message.constant';

/* -------------------------------------------------------------------------- */
/*                            Analytics Service                            */
/* -------------------------------------------------------------------------- */
@Injectable()
export class AnalyticsService {
  private readonly logger = new Logger(AnalyticsService.name);
  private readonly bigQuery: BigQuery;
  private readonly projectId: string;
  private readonly datasetId: string;

  constructor(private readonly configService: ConfigService) {
    this.projectId = this.configService.getOrThrow<string>(
      'GOOGLE_CLOUD_PROJECT_ID',
    );
    this.datasetId = this.configService.getOrThrow<string>(
      'BIGQUERY_DATASET_ID',
    );
    this.bigQuery = new BigQuery({ projectId: this.projectId });
  }

  /* ======================================================================= */
  /*                              PRIVATE HELPERS                             */
  /* ======================================================================= */

  private getTableRef(date: string): string {
    return `\`${this.projectId}.${this.datasetId}.events_${date.replace(/-/g, '')}\``;
  }

  private async resolveTableRef(date?: string): Promise<string> {
    if (date) return this.getTableRef(date);
    const rows = await this.runQuery<{ event_date: string }>(`
      SELECT REGEXP_EXTRACT(table_id, r'^events_(\\d{8})$') AS event_date
      FROM \`${this.projectId}.${this.datasetId}.__TABLES__\`
      WHERE REGEXP_CONTAINS(table_id, r'^events_\\d{8}$')
      ORDER BY event_date DESC
      LIMIT 1
    `);
    const latest = rows[0]?.event_date;
    if (!latest) throw new AppException(ERRORS.analytics.noData);
    return this.getTableRef(latest);
  }

  /* ======================================================================= */
  /*                              PUBLIC METHODS                              */
  /* ======================================================================= */

  /* ****************************GetAvailableDates**************************** */
  async getAvailableDates(): Promise<string[]> {
    const query = `
      SELECT
        REGEXP_EXTRACT(table_id, r'^events_(\\d{8})$') AS event_date
      FROM \`${this.projectId}.${this.datasetId}.__TABLES__\`
      WHERE REGEXP_CONTAINS(table_id, r'^events_\\d{8}$')
      ORDER BY event_date DESC
      LIMIT 90
    `;
    const rows = await this.runQuery<{ event_date: string | null }>(query);
    return rows.map((r) => r.event_date).filter((d): d is string => d != null);
  }

  /* ****************************GetOverview**************************** */
  async getOverview(queryDto: AnalyticsCursorQueryDto) {
    const tableRef = await this.resolveTableRef(queryDto.date);
    const query = `
      SELECT
        event_name,
        COUNT(*) AS total
      FROM ${tableRef}
      GROUP BY event_name
      ORDER BY total DESC
    `;
    return this.runCursorQuery(query, queryDto);
  }

  /* ****************************GetTopViewedProducts**************************** */
  async getTopViewedProducts(queryDto: AnalyticsCursorQueryDto) {
    const tableRef = await this.resolveTableRef(queryDto.date);
    const query = `
      SELECT
        item.item_id AS product_id,
        item.item_name AS product_name,
        COUNT(*) AS views
      FROM ${tableRef},
      UNNEST(items) AS item
      WHERE event_name = 'view_item'
        AND item.item_id IS NOT NULL
      GROUP BY product_id, product_name
      ORDER BY views DESC
    `;
    return this.runCursorQuery(query, queryDto);
  }

  /* ****************************GetTopCategories**************************** */
  async getTopCategories(queryDto: AnalyticsCursorQueryDto) {
    const tableRef = await this.resolveTableRef(queryDto.date);
    const query = `
      SELECT
        (
          SELECT value.string_value
          FROM UNNEST(event_params)
          WHERE key = 'category_name'
        ) AS category_name,
        COUNT(*) AS clicks
      FROM ${tableRef}
      WHERE event_name = 'category_click'
      GROUP BY category_name
      HAVING category_name IS NOT NULL
      ORDER BY clicks DESC
    `;
    return this.runCursorQuery(query, queryDto);
  }

  /* ****************************GetConversionFunnel**************************** */
  async getConversionFunnel(queryDto?: AnalyticsDateQueryDto) {
    const tableRef = await this.resolveTableRef(queryDto?.date);
    const query = `
      SELECT
        event_name,
        COUNT(*) AS total
      FROM ${tableRef}
      WHERE event_name IN (
        'view_item',
        'add_to_cart',
        'begin_checkout',
        'purchase'
      )
      GROUP BY event_name
      ORDER BY
        CASE event_name
          WHEN 'view_item' THEN 1
          WHEN 'add_to_cart' THEN 2
          WHEN 'begin_checkout' THEN 3
          WHEN 'purchase' THEN 4
        END
    `;
    return this.runQuery(query);
  }

  /* ****************************GetRushHours**************************** */
  async getRushHours(queryDto?: AnalyticsDateQueryDto) {
    const tableRef = await this.resolveTableRef(queryDto?.date);
    const query = `
      SELECT
        EXTRACT(DAYOFWEEK FROM DATETIME(TIMESTAMP_MICROS(event_timestamp), "Africa/Tunis")) AS day_of_week,
        FORMAT_DATETIME('%A', DATETIME(TIMESTAMP_MICROS(event_timestamp), "Africa/Tunis")) AS day_name,
        EXTRACT(HOUR FROM DATETIME(TIMESTAMP_MICROS(event_timestamp), "Africa/Tunis")) AS hour,
        FORMAT('%02d:00 - %02d:59',
          EXTRACT(HOUR FROM DATETIME(TIMESTAMP_MICROS(event_timestamp), "Africa/Tunis")),
          EXTRACT(HOUR FROM DATETIME(TIMESTAMP_MICROS(event_timestamp), "Africa/Tunis"))
        ) AS hour_label,
        COUNT(DISTINCT IF(
          (SELECT value.int_value FROM UNNEST(event_params) WHERE key = 'ga_session_id') IS NOT NULL,
          CONCAT(
            user_pseudo_id,
            CAST(
              (SELECT value.int_value FROM UNNEST(event_params) WHERE key = 'ga_session_id')
              AS STRING
            )
          ),
          NULL
        )) AS sessions,
        COUNTIF(event_name = 'purchase') AS commandes
      FROM ${tableRef}
      GROUP BY day_of_week, day_name, hour, hour_label
      ORDER BY sessions DESC
    `;
    return this.runQuery(query);
  }

  /* ****************************GetTopAddedToCartProducts**************************** */
  async getTopAddedToCartProducts(queryDto: AnalyticsCursorQueryDto) {
    const tableRef = await this.resolveTableRef(queryDto.date);
    const query = `
      SELECT
        item.item_id AS product_id,
        item.item_name AS product_name,
        COUNT(*) AS add_to_cart_count
      FROM ${tableRef},
      UNNEST(items) AS item
      WHERE event_name = 'add_to_cart'
        AND item.item_id IS NOT NULL
      GROUP BY product_id, product_name
      ORDER BY add_to_cart_count DESC
    `;
    return this.runCursorQuery(query, queryDto);
  }

  /* ****************************GetTopPurchasedProducts**************************** */
  async getTopPurchasedProducts(queryDto: AnalyticsCursorQueryDto) {
    const tableRef = await this.resolveTableRef(queryDto.date);
    const query = `
      SELECT
        item.item_id AS product_id,
        item.item_name AS product_name,
        COUNT(*) AS purchase_count,
        SUM(IFNULL(item.quantity, 1)) AS total_quantity,
        SUM(IFNULL(item.price, 0) * IFNULL(item.quantity, 1)) AS total_revenue
      FROM ${tableRef},
      UNNEST(items) AS item
      WHERE event_name = 'purchase'
        AND item.item_id IS NOT NULL
      GROUP BY product_id, product_name
      ORDER BY purchase_count DESC
    `;
    return this.runCursorQuery(query, queryDto);
  }

  /* ****************************GetViewedNotPurchasedProducts**************************** */
  async getViewedNotPurchasedProducts(queryDto: AnalyticsCursorQueryDto) {
    const tableRef = await this.resolveTableRef(queryDto.date);
    const query = `
      WITH viewed_products AS (
        SELECT
          item.item_id AS product_id,
          item.item_name AS product_name,
          COUNT(*) AS views
        FROM ${tableRef},
        UNNEST(items) AS item
        WHERE event_name = 'view_item'
          AND item.item_id IS NOT NULL
        GROUP BY product_id, product_name
      ),
      added_to_cart_products AS (
        SELECT
          item.item_id AS product_id,
          COUNT(*) AS add_to_cart_count
        FROM ${tableRef},
        UNNEST(items) AS item
        WHERE event_name = 'add_to_cart'
          AND item.item_id IS NOT NULL
        GROUP BY product_id
      ),
      purchased_products AS (
        SELECT
          item.item_id AS product_id,
          COUNT(*) AS purchases
        FROM ${tableRef},
        UNNEST(items) AS item
        WHERE event_name = 'purchase'
          AND item.item_id IS NOT NULL
        GROUP BY product_id
      )
      SELECT
        v.product_id,
        v.product_name,
        v.views,
        COALESCE(a.add_to_cart_count, 0) AS add_to_cart_count,
        COALESCE(p.purchases, 0) AS purchases,
        ROUND(SAFE_DIVIDE(COALESCE(a.add_to_cart_count, 0), v.views) * 100, 1) AS conversion_rate
      FROM viewed_products v
      LEFT JOIN added_to_cart_products a ON v.product_id = a.product_id
      LEFT JOIN purchased_products p ON v.product_id = p.product_id
      WHERE COALESCE(p.purchases, 0) = 0
      ORDER BY v.views DESC
    `;
    return this.runCursorQuery(query, queryDto);
  }

  /* ****************************GetTopSearchTerms**************************** */
  async getTopSearchTerms(queryDto: AnalyticsCursorQueryDto) {
    const tableRef = await this.resolveTableRef(queryDto.date);
    const query = `
      SELECT
        (SELECT value.string_value FROM UNNEST(event_params) WHERE key = 'search_term') AS search_term,
        (SELECT value.string_value FROM UNNEST(event_params) WHERE key = 'source') AS source,
        AVG((SELECT value.int_value FROM UNNEST(event_params) WHERE key = 'results_count')) AS average_results_count,
        COUNT(*) AS searches
      FROM ${tableRef}
      WHERE event_name = 'search_performed'
      GROUP BY search_term, source
      HAVING search_term IS NOT NULL
      ORDER BY searches DESC
    `;
    return this.runCursorQuery(query, queryDto);
  }

  /* ****************************GetZeroResultSearches**************************** */
  async getZeroResultSearches(queryDto: AnalyticsCursorQueryDto) {
    const tableRef = await this.resolveTableRef(queryDto.date);
    const query = `
      SELECT
        (SELECT value.string_value FROM UNNEST(event_params) WHERE key = 'search_term') AS search_term,
        (SELECT value.string_value FROM UNNEST(event_params) WHERE key = 'source') AS source,
        COUNT(*) AS zero_result_count
      FROM ${tableRef}
      WHERE event_name = 'zero_result_search'
      GROUP BY search_term, source
      HAVING search_term IS NOT NULL
      ORDER BY zero_result_count DESC
    `;
    return this.runCursorQuery(query, queryDto);
  }

  /* ****************************GetAnalyticsSummary**************************** */
  async getAnalyticsSummary(queryDto?: AnalyticsDateQueryDto) {
    const tableRef = await this.resolveTableRef(queryDto?.date);
    const query = `
      WITH base AS (
        SELECT
          event_name,
          user_pseudo_id,
          (SELECT value.int_value FROM UNNEST(event_params) WHERE key = 'ga_session_id') AS ga_session_id,
          (SELECT value.int_value FROM UNNEST(event_params) WHERE key = 'engagement_time_msec') AS engagement_time_msec
        FROM ${tableRef}
      ),
      session_durations AS (
        SELECT
          user_pseudo_id,
          ga_session_id,
          SUM(COALESCE(engagement_time_msec, 0)) / 1000 AS duration_seconds
        FROM base
        WHERE ga_session_id IS NOT NULL
        GROUP BY user_pseudo_id, ga_session_id
      ),
      summary AS (
        SELECT
          (
            SELECT COUNT(DISTINCT CONCAT(user_pseudo_id, CAST(ga_session_id AS STRING)))
            FROM base
            WHERE ga_session_id IS NOT NULL
          ) AS total_sessions,
          CAST(
            COALESCE(
              (SELECT ROUND(AVG(duration_seconds)) FROM session_durations),
              0
            ) AS INT64
          ) AS average_session_duration_seconds,
          (SELECT COUNT(DISTINCT user_pseudo_id) FROM base) AS total_users,
          (SELECT COUNT(DISTINCT user_pseudo_id) FROM base WHERE event_name = 'first_open') AS new_users
      )
      SELECT
        total_sessions,
        average_session_duration_seconds,
        FORMAT(
          '%dm %ds',
          DIV(average_session_duration_seconds, 60),
          MOD(average_session_duration_seconds, 60)
        ) AS average_session_duration_label,
        total_users,
        new_users,
        total_users - new_users AS returning_users
      FROM summary
    `;

    const rows = await this.runQuery(query);
    if (!rows[0]) throw new AppException(ERRORS.analytics.noData);
    return rows[0];
  }

  /* ****************************GetDeviceBreakdown**************************** */
  async getDeviceBreakdown(queryDto?: AnalyticsDateQueryDto) {
    const tableRef = await this.resolveTableRef(queryDto?.date);
    const query = `
      WITH devices AS (
        SELECT
          CASE
            WHEN LOWER(device.operating_system) LIKE '%android%' THEN 'ANDROID'
            WHEN LOWER(device.operating_system) IN ('ios', 'iphone os') THEN 'IOS'
            ELSE 'OTHER'
          END AS platform,
          user_pseudo_id
        FROM ${tableRef}
        WHERE user_pseudo_id IS NOT NULL
      ),
      grouped AS (
        SELECT
          platform,
          COUNT(DISTINCT user_pseudo_id) AS users
        FROM devices
        GROUP BY platform
      )
      SELECT
        platform,
        users,
        ROUND(SAFE_DIVIDE(users, SUM(users) OVER()) * 100, 1) AS percentage
      FROM grouped
      ORDER BY users DESC
    `;
    return this.runQuery(query);
  }

  /* ======================================================================= */
  /*                             PRIVATE METHODS                              */
  /* ======================================================================= */

  private async runQuery<T = Record<string, unknown>>(
    query: string,
  ): Promise<T[]> {
    try {
      const [rows] = await this.bigQuery.query({ query });
      return rows as T[];
    } catch (err) {
      this.logger.error('BigQuery query failed', err);
      throw new AppException(ERRORS.analytics.queryFailed);
    }
  }

  private async runCursorQuery<T = Record<string, unknown>>(
    query: string,
    pagination: AnalyticsCursorQueryDto,
  ): Promise<GetMobileResponseDto<T>> {
    const limit = pagination.limit ?? 10;
    const offset = pagination.cursor ? Number(pagination.cursor) : 0;

    const safeLimit = Math.min(Math.max(limit, 1), 50);
    const safeOffset = Number.isFinite(offset) && offset > 0 ? offset : 0;

    const paginatedQuery = `
      ${query}
      LIMIT ${safeLimit + 1}
      OFFSET ${safeOffset}
    `;

    const rows = await this.runQuery<T>(paginatedQuery);

    const hasNextPage = rows.length > safeLimit;
    const nodes = hasNextPage ? rows.slice(0, safeLimit) : rows;

    return {
      pageInfo: {
        hasNextPage,
        nextCursor: hasNextPage ? String(safeOffset + safeLimit) : null,
      },
      nodes,
    };
  }
}
