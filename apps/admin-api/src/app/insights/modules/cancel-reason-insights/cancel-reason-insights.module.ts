import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderCancelReasonEntity } from '@ridy/database/taxi/order-cancel-reason.entity';
import { TaxiOrderEntity } from '@ridy/database/taxi/taxi-order.entity';
import { CancelReasonInsightsService } from './cancel-reason-insights.service';
import { CancelReasonInsightsResolver } from './cancel-reason-insights.resolver';

@Module({
  imports: [
    TypeOrmModule.forFeature([OrderCancelReasonEntity, TaxiOrderEntity]),
  ],
  providers: [CancelReasonInsightsService, CancelReasonInsightsResolver],
})
export class CancelReasonInsightsModule {}
