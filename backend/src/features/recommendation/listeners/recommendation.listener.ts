/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { RECOMMENDATION_EVENTS } from '../events/recommendation.events';
import type { RecommendationOrderConfirmedEvent } from '../events/recommendation.events';
import { RecommendationJobService } from '../recommendation-job.service';
/* -------------------------------------------------------------------------- */
/*                          Recommendation Listener                           */
/* -------------------------------------------------------------------------- */

@Injectable()
export class RecommendationListener {
  constructor(
    private readonly recommendationJobService: RecommendationJobService,
  ) {}

  /* -------------------------------------------------------------------------- */
  /*                      Handle Order Confirmed Event                          */
  /* -------------------------------------------------------------------------- */

  @OnEvent(RECOMMENDATION_EVENTS.ORDER_CONFIRMED)
  async handleOrderConfirmed(
    payload: RecommendationOrderConfirmedEvent,
  ): Promise<void> {
    console.log('RECOMMENDATION LISTENER RECEIVED EVENT', payload);

    await this.recommendationJobService.enqueueUserRecalculation(
      payload.userId,
    );
  }
}
