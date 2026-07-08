import { apiClient } from '@lib/api-client';
import { HomeBannerTargetType } from '../types';

export type ValidateHomeBannerBody = {
  startAt?: string;
  endAt?: string;
  targetType?: HomeBannerTargetType;
  targetValue?: string;
};

export const validateHomeBanner = ({
  body
}: {
  body: ValidateHomeBannerBody;
}): Promise<{ data: { valid: boolean } }> => {
  return apiClient.post('/home-banners/validate', body);
};
