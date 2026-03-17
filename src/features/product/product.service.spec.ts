/************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Test, TestingModule } from '@nestjs/testing';
import { ProductService } from './product.service';
import { DatabaseService } from 'src/database/database.service';

/* -------------------------------------------------------------------------- */
/*                              Product Module                               */
/* -------------------------------------------------------------------------- */

describe('ProductService', () => {
  let service: ProductService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductService, { provide: DatabaseService, useValue: {} }],
    }).compile();

    service = module.get<ProductService>(ProductService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
