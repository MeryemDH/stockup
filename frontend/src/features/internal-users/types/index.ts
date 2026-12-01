/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

// Types
import { PaginateResponse } from '@shared/types/pagination';
import { User } from '@shared/types/user';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

type AdminUserNode = User;
type InternalUsersStats = {
  total: number;
  active: number;
  admins: number;
  support: number;
};



/* -------------------------------------------------------------------------- */
/*                                   Api Types                                */
/* -------------------------------------------------------------------------- */

type ApiGetInternalUsers = PaginateResponse<AdminUserNode>;
type ApiGetInternalUserById = { data: AdminUserNode };
type ApiCreateInternalUser = {
  data: AdminUserNode;
};

type ApiUpdateInternalUser = ApiCreateInternalUser;

type ApiDeleteInternalUser = {
  data: {
    deletedCount: number;
  };
};

type InternalUsersStatsResponse = { data: InternalUsersStats };

export type {
  AdminUserNode,
  ApiGetInternalUsers,
  ApiGetInternalUserById,
  ApiCreateInternalUser,
  ApiUpdateInternalUser,
  ApiDeleteInternalUser,
  InternalUsersStatsResponse
};
