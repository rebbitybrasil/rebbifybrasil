import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TaxiOrderEntity } from '@ridy/database/taxi/taxi-order.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TaxiOrderInsightsService {
  constructor(
    @InjectRepository(TaxiOrderEntity)
    private taxiOrderRepository: Repository<TaxiOrderEntity>,
  ) {}
}
