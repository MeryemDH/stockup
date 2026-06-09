/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

// Types
import { Categories } from '@shared/types/categories';
import { PaginateResponse } from '@shared/types/pagination';
import { localizedText } from '@shared/types/translation';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

type CategoryNode = Categories & {
  categoryDisplayName: localizedText;
  description: localizedText;
  productsCount: number;
};
type CategoriesStats = {
  total: number;
  active: number;
  popular: number;
  withProducts: number;
};

/* -------------------------------------------------------------------------- */
/*                                   Api Types                                */
/* -------------------------------------------------------------------------- */

type ApiGetCategories = PaginateResponse<CategoryNode>;

type ApiCreateCategory = {
  data: {
    id: string;
    displayNameId: string;
    descriptionId: string;
    isActive: boolean;
    isPopular: boolean;
    isNew: boolean;
    iconUrl: string | null;
    iconCloudinaryId: string | null;
    createdAt: string;
    updatedAt: string;
  };
};

type ApiUpdateCategory = ApiCreateCategory;

type ApiDeleteCategory = {
  data: {
    deletedCount: number;
  };
};


type CategoriesStatsResponse = { data: CategoriesStats };


export type {
  ApiGetCategories,
  CategoryNode,
  ApiCreateCategory,
  ApiUpdateCategory,
  ApiDeleteCategory,
  CategoriesStatsResponse
};
