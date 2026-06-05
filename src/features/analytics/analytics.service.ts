/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { Injectable } from '@nestjs/common';
import { BigQuery } from '@google-cloud/bigquery';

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
  async getOverview() {
    const query = `
      SELECT
        event_name,
        COUNT(*) AS total
      FROM \`${this.projectId}.${this.datasetId}.events_*\`
      GROUP BY event_name
      ORDER BY total DESC
    `;

    const [rows] = await this.bigQuery.query({ query });
    return rows;
  }
  /* ****************************GetTopViewedProducts**************************** */
  async getTopViewedProducts() {
    const query = `
      SELECT
        item.item_id AS product_id,
        item.item_name AS product_name,
        COUNT(*) AS views
      FROM \`${this.projectId}.${this.datasetId}.events_*\`,
      UNNEST(items) AS item
      WHERE event_name = 'view_item'
      GROUP BY product_id, product_name
      ORDER BY views DESC
      LIMIT 10
    `;

    const [rows] = await this.bigQuery.query({ query });
    return rows;
  }
  /* ****************************GetTopCategories**************************** */
  async getTopCategories() {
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
      ORDER BY clicks DESC
      LIMIT 10
    `;

    const [rows] = await this.bigQuery.query({ query });
    return rows;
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

    const [rows] = await this.bigQuery.query({ query });
    return rows;
  }
  /* ****************************GetRushHours**************************** */
  async getRushHours() {
    const query = `
      SELECT
        EXTRACT(DAYOFWEEK FROM TIMESTAMP_MICROS(event_timestamp)) AS day_of_week,
        EXTRACT(HOUR FROM TIMESTAMP_MICROS(event_timestamp)) AS hour,
        COUNT(*) AS total_events
      FROM \`${this.projectId}.${this.datasetId}.events_*\`
      GROUP BY day_of_week, hour
      ORDER BY total_events DESC
      LIMIT 20
    `;

    const [rows] = await this.bigQuery.query({ query });
    return rows;
  }
}
