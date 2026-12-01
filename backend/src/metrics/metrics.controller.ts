/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Controller } from '@nestjs/common';
import { PrometheusController } from '@willsoto/nestjs-prometheus';
import { Public } from '../common/decorators/public.decorator';

/* -------------------------------------------------------------------------- */
/*                            Metrics Controller                              */
/* -------------------------------------------------------------------------- */

/**
 * Public-facing wrapper around the Prometheus metrics controller.
 * Marked with @Public() so the global JwtAuthGuard does not block
 * Prometheus scraping. Exposure to the public internet is restricted
 * at the Ingress level (see infrastructure repo).
 */
@Public()
@Controller()
export class MetricsController extends PrometheusController {}
