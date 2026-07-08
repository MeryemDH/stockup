import { HttpStatus } from '@nestjs/common';
import { SUCCESS_MESSAGES } from 'src/utils/constants';

export const HOME_BANNERS_ROUTE = {
  BASE: 'home-banners',

  CREATE: {
    path: '',
    status: HttpStatus.CREATED,
    responseMessage: SUCCESS_MESSAGES.homeBanners.created,
    description: SUCCESS_MESSAGES.homeBanners.created,
    errors: [],
  },
  VALIDATE: {
    path: 'validate',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.homeBanners.validated,
    description: SUCCESS_MESSAGES.homeBanners.validated,
    errors: [],
  },
  FIND_ALL: {
    path: '',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.homeBanners.foundAll,
    description: SUCCESS_MESSAGES.homeBanners.foundAll,
    errors: [],
  },
  FIND_MOBILE: {
    path: 'mobile',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.homeBanners.foundAll,
    description: SUCCESS_MESSAGES.homeBanners.foundAll,
    errors: [],
  },
  UPDATE: {
    path: ':bannerId',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.homeBanners.updated,
    description: SUCCESS_MESSAGES.homeBanners.updated,
    errors: [],
  },
  DELETE: {
    path: '',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.homeBanners.deleted,
    description: SUCCESS_MESSAGES.homeBanners.deleted,
    errors: [],
  },
};
