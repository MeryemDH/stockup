/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';

/* -------------------------------------------------------------------------- */
/*                         Recommendation Job Service                         */
/* -------------------------------------------------------------------------- */

@Injectable()
export class RecommendationJobService {
  constructor(private readonly databaseService: DatabaseService) {}

  /* -------------------------------------------------------------------------- */
  /*                      Enqueue User Recommendation Job                       */
  /* -------------------------------------------------------------------------- */

 async enqueueUserRecalculation(userId: string): Promise<void> {
  console.log('ENQUEUE RECOMMENDATION JOB FOR USER:', userId);

  await this.databaseService.recommendationJob.upsert({
    where: {
      userId,
    },
    update: {
      status: 'PENDING',
      attempts: 0,
      lastError: null,
      lockedAt: null,
      processedAt: null,
    },
    create: {
      userId,
      status: 'PENDING',
    },
  });
}
}