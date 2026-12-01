/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { DatabaseService } from 'src/database/database.service';
import { RecommendationService } from './recommendation.service';

/* -------------------------------------------------------------------------- */
/*                      Recommendation Job Processor                          */
/* -------------------------------------------------------------------------- */

@Injectable()
export class RecommendationJobProcessor {
  private isRunning = false;

  constructor(
    private readonly databaseService: DatabaseService,
    private readonly recommendationService: RecommendationService,
  ) {}

  /* -------------------------------------------------------------------------- */
  /*                         Process Pending Jobs                               */
  /* -------------------------------------------------------------------------- */

  @Cron(CronExpression.EVERY_10_SECONDS)
  async processPendingJobs(): Promise<void> {
    if (this.isRunning) {
      return;
    }

    this.isRunning = true;

    try {
      const jobs = await this.databaseService.recommendationJob.findMany({
        where: {
          OR: [
            {
              status: 'PENDING',
            },
            {
              status: 'FAILED',
              attempts: {
                lt: 3,
              },
            },
          ],
        },
        orderBy: {
          updatedAt: 'asc',
        },
        take: 2,
      });

      for (const job of jobs) {
        await this.processJob(job.id, job.userId);
      }
    } finally {
      this.isRunning = false;
    }
  }

  /* -------------------------------------------------------------------------- */
  /*                              Process One Job                               */
  /* -------------------------------------------------------------------------- */

  private async processJob(jobId: string, userId: string): Promise<void> {
    await this.databaseService.recommendationJob.update({
      where: {
        id: jobId,
      },
      data: {
        status: 'PROCESSING',
        lockedAt: new Date(),
      },
    });

    try {
      await this.recommendationService.recalculateForUser(userId);

      await this.databaseService.recommendationJob.update({
        where: {
          id: jobId,
        },
        data: {
          status: 'DONE',
          processedAt: new Date(),
          lastError: null,
        },
      });
    } catch (error) {
      await this.databaseService.recommendationJob.update({
        where: {
          id: jobId,
        },
        data: {
          status: 'FAILED',
          attempts: {
            increment: 1,
          },
          lastError: error instanceof Error ? error.message : 'Unknown error',
        },
      });
    }
  }
}