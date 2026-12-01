/************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/database/database.module';
import { InternalUsersService } from './internal-users.service';
import { InternalUsersController } from './internal-users.controller';
import { HashValueHelper } from 'src/utils/helpers/hash-value.helper';
import { MailModule } from 'src/common/modules/mail/mail.module';

/* -------------------------------------------------------------------------- */
/*                              internal-users Module                         */
/* -------------------------------------------------------------------------- */

@Module({
  imports: [DatabaseModule, MailModule],
  controllers: [InternalUsersController],
  providers: [InternalUsersService, HashValueHelper],
})
export class InternalUsersModule {}
