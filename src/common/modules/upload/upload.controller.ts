/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Controller, Get, Query } from '@nestjs/common';
import { UploadService } from './upload.service';
import { SignatureQueryDto } from './dto/signature-query';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { SignatureResponseDto } from './dto/signature-response';
import { Roles } from 'src/common/decorators/roles.decorator';
import { Role } from 'src/utils/enums';

/* -------------------------------------------------------------------------- */
/*                                 Upload Controller                                  */
/* -------------------------------------------------------------------------- */
@Controller('upload')
export class UploadController {
  constructor(private readonly uploadService: UploadService) {}
  @Roles(Role.ADMIN, Role.SUPPORT, Role.CUSTOMER)
  @Get('signature')
  @SwaggerResponse({
    description: 'Signature generated successfully',
    type: SignatureResponseDto,
  })
  getSignature(
    @Query() query: SignatureQueryDto,
  ): Promise<SignatureResponseDto> {
    return this.uploadService.generateSignature(query);
  }
}
