/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { Injectable } from '@nestjs/common';
import { BigQuery } from '@google-cloud/bigquery';
import { AnalyticsCursorQueryDto } from './dto/requests/analytics-cursor-query.dto';
type AnalyticsCursorQuery = {
  cursor?: string;
  limit: number;
};

type CursorPageInfo = {
  hasNextPage: boolean;
  nextCursor: string | null;
};

type CursorPaginatedResponse<T> = {
  pageInfo: CursorPageInfo;
  nodes: T[];
};
@Injectable()
export class AnalyticsService {
  private readonly bigQuery: BigQuery;
  private readonly projectId = process.env.GOOGLE_CLOUD_PROJECT_ID!;
  private readonly datasetId = process.env.BIGQUERY_DATASET_ID!;

  constructor() {
    this.bigQuery = new BigQuery({
      projectId: this.projectId,
    });
  }
  /* ****************************GetOverview**************************** */
  async getOverview(queryDto: AnalyticsCursorQueryDto) {
    const query = `
    SELECT
      event_name,
      COUNT(*) AS total
    FROM \`${this.projectId}.${this.datasetId}.events_*\`
    GROUP BY event_name
    ORDER BY total DESC
  `;

    return this.runCursorQuery(query, queryDto);
  }
  /* ****************************GetTopViewedProducts**************************** */
  async getTopViewedProducts(queryDto: AnalyticsCursorQueryDto) {
    const query = `
    SELECT
      item.item_id AS product_id,
      item.item_name AS product_name,
      COUNT(*) AS views
    FROM \`${this.projectId}.${this.datasetId}.events_*\`,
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
    const query = `
    SELECT
      (
        SELECT value.string_value
        FROM UNNEST(event_params)
        WHERE key = 'category_name'
      ) AS category_name,
      COUNT(*) AS clicks
    FROM \`${this.projectId}.${this.datasetId}.events_*\`
    WHERE event_name = 'category_click'
    GROUP BY category_name
    HAVING category_name IS NOT NULL
    ORDER BY clicks DESC
  `;

    return this.runCursorQuery(query, queryDto);
  }
  /* ****************************GetConversionFunnel**************************** */
  async getConversionFunnel() {
    const query = `
      SELECT
        event_name,
        COUNT(*) AS total
      FROM \`${this.projectId}.${this.datasetId}.events_*\`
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
  async getRushHours(queryDto: AnalyticsCursorQueryDto) {
    const query = `
    SELECT
      EXTRACT(DAYOFWEEK FROM DATETIME(TIMESTAMP_MICROS(event_timestamp), "Africa/Tunis")) AS day_of_week,
      FORMAT_DATETIME('%A', DATETIME(TIMESTAMP_MICROS(event_timestamp), "Africa/Tunis")) AS day_name,
      EXTRACT(HOUR FROM DATETIME(TIMESTAMP_MICROS(event_timestamp), "Africa/Tunis")) AS hour,
      FORMAT('%02d:00 - %02d:59',
        EXTRACT(HOUR FROM DATETIME(TIMESTAMP_MICROS(event_timestamp), "Africa/Tunis")),
        EXTRACT(HOUR FROM DATETIME(TIMESTAMP_MICROS(event_timestamp), "Africa/Tunis"))
      ) AS hour_label,
      COUNT(*) AS total_events
    FROM \`${this.projectId}.${this.datasetId}.events_*\`
    GROUP BY day_of_week, day_name, hour, hour_label
    ORDER BY total_events DESC
  `;

    return this.runCursorQuery(query, queryDto);
  }
  /* ****************************GetActiveUsersSessions**************************** */
  async getActiveUsersSessions(queryDto: AnalyticsCursorQueryDto) {
    const query = `
    SELECT
      event_date,
      COUNT(DISTINCT user_pseudo_id) AS active_users,
      COUNTIF(event_name = 'session_start') AS sessions
    FROM \`${this.projectId}.${this.datasetId}.events_*\`
    GROUP BY event_date
    ORDER BY event_date DESC
  `;

    return this.runCursorQuery(query, queryDto);
  }

  /* ****************************GetTopAddedToCartProducts**************************** */
  async getTopAddedToCartProducts(queryDto: AnalyticsCursorQueryDto) {
    const query = `
    SELECT
      item.item_id AS product_id,
      item.item_name AS product_name,
      COUNT(*) AS add_to_cart_count
    FROM \`${this.projectId}.${this.datasetId}.events_*\`,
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
    const query = `
    SELECT
      item.item_id AS product_id,
      item.item_name AS product_name,
      COUNT(*) AS purchase_count,
      SUM(IFNULL(item.quantity, 1)) AS total_quantity,
      SUM(IFNULL(item.price, 0) * IFNULL(item.quantity, 1)) AS total_revenue
    FROM \`${this.projectId}.${this.datasetId}.events_*\`,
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
    const query = `
    WITH viewed_products AS (
      SELECT
        item.item_id AS product_id,
        item.item_name AS product_name,
        COUNT(*) AS views
      FROM \`${this.projectId}.${this.datasetId}.events_*\`,
      UNNEST(items) AS item
      WHERE event_name = 'view_item'
        AND item.item_id IS NOT NULL
      GROUP BY product_id, product_name
    ),
    added_to_cart_products AS (
      SELECT
        item.item_id AS product_id,
        COUNT(*) AS add_to_cart_count
      FROM \`${this.projectId}.${this.datasetId}.events_*\`,
      UNNEST(items) AS item
      WHERE event_name = 'add_to_cart'
        AND item.item_id IS NOT NULL
      GROUP BY product_id
    ),
    purchased_products AS (
      SELECT
        item.item_id AS product_id,
        COUNT(*) AS purchases
      FROM \`${this.projectId}.${this.datasetId}.events_*\`,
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
    LEFT JOIN added_to_cart_products a
      ON v.product_id = a.product_id
    LEFT JOIN purchased_products p
      ON v.product_id = p.product_id
    WHERE COALESCE(p.purchases, 0) = 0
    ORDER BY v.views DESC
  `;

    return this.runCursorQuery(query, queryDto);
  }
  /* ****************************GetTopSearchTerms**************************** */
  async getTopSearchTerms(queryDto: AnalyticsCursorQueryDto) {
    const query = `
    SELECT
      (
        SELECT value.string_value
        FROM UNNEST(event_params)
        WHERE key = 'search_term'
      ) AS search_term,
      (
        SELECT value.string_value
        FROM UNNEST(event_params)
        WHERE key = 'source'
      ) AS source,
      AVG(
        (
          SELECT value.int_value
          FROM UNNEST(event_params)
          WHERE key = 'results_count'
        )
      ) AS average_results_count,
      COUNT(*) AS searches
    FROM \`${this.projectId}.${this.datasetId}.events_*\`
    WHERE event_name = 'search_performed'
    GROUP BY search_term, source
    HAVING search_term IS NOT NULL
    ORDER BY searches DESC
  `;

    return this.runCursorQuery(query, queryDto);
  }
  /* ****************************GetZeroResultSearches**************************** */
  async getZeroResultSearches(queryDto: AnalyticsCursorQueryDto) {
    const query = `
    SELECT
      (
        SELECT value.string_value
        FROM UNNEST(event_params)
        WHERE key = 'search_term'
      ) AS search_term,
      (
        SELECT value.string_value
        FROM UNNEST(event_params)
        WHERE key = 'source'
      ) AS source,
      COUNT(*) AS zero_result_count
    FROM \`${this.projectId}.${this.datasetId}.events_*\`
    WHERE event_name = 'zero_result_search'
    GROUP BY search_term, source
    HAVING search_term IS NOT NULL
    ORDER BY zero_result_count DESC
  `;

    return this.runCursorQuery(query, queryDto);
  }
  /* ****************************GetAnalyticsSummary**************************** */
  async getAnalyticsSummary() {
    const query = `
    WITH base AS (
      SELECT
        event_name,
        user_pseudo_id,
        (
          SELECT value.int_value
          FROM UNNEST(event_params)
          WHERE key = 'ga_session_id'
        ) AS ga_session_id,
        (
          SELECT value.int_value
          FROM UNNEST(event_params)
          WHERE key = 'engagement_time_msec'
        ) AS engagement_time_msec
      FROM \`${this.projectId}.${this.datasetId}.events_*\`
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
          SELECT COUNT(*)
          FROM base
          WHERE event_name = 'session_start'
        ) AS total_sessions,

        CAST(
          COALESCE(
            (
              SELECT ROUND(AVG(duration_seconds))
              FROM session_durations
            ),
            0
          ) AS INT64
        ) AS average_session_duration_seconds,

        (
          SELECT COUNT(DISTINCT user_pseudo_id)
          FROM base
        ) AS total_users,

        (
          SELECT COUNT(DISTINCT user_pseudo_id)
          FROM base
          WHERE event_name = 'first_open'
        ) AS new_users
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
    return rows[0];
  }

  /* ****************************GetDeviceBreakdown**************************** */
  async getDeviceBreakdown() {
    const query = `
    WITH devices AS (
      SELECT
        CASE
          WHEN LOWER(device.operating_system) LIKE '%android%' THEN 'ANDROID'
          WHEN LOWER(device.operating_system) IN ('ios', 'iphone os') THEN 'IOS'
          ELSE 'OTHER'
        END AS platform,
        user_pseudo_id
      FROM \`${this.projectId}.${this.datasetId}.events_*\`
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
    const [rows] = await this.bigQuery.query({ query });
    return rows as T[];
  }

  private async runCursorQuery<T = Record<string, unknown>>(
    query: string,
    pagination: AnalyticsCursorQuery,
  ): Promise<CursorPaginatedResponse<T>> {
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
