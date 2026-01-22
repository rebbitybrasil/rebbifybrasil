import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CustomerEntity } from '@ridy/database/customer.entity';
import { CustomerSessionEntity } from '@ridy/database/customer-session.entity';
import { ProviderTransactionEntity } from '@ridy/database/provider-transaction.entity';
import { CustomersInsightsService } from './customers-insights.service';
import { CustomersInsightsResolver } from './customers-insights.resolver';
import { RiderTransactionEntity } from '@ridy/database/rider-transaction.entity';
import { TaxiOrderEntity } from '@ridy/database/taxi/taxi-order.entity';
import { ShopOrderEntity } from '@ridy/database/shop/shop-order.entity';
import { ParkOrderEntity } from '@ridy/database/parking/park-order.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CustomerEntity,
      CustomerSessionEntity,
      ProviderTransactionEntity,
      RiderTransactionEntity,
      TaxiOrderEntity,
      ShopOrderEntity,
      ParkOrderEntity,
    ]),
  ],
  providers: [CustomersInsightsService, CustomersInsightsResolver],
  exports: [],
})
export class CustomerInsightsModule {}
