import { Module } from '@nestjs/common';
import { ParkingInsightsService } from './parking-insights.service';
import { ParkingInsightsResolver } from './parking-insights.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ParkSpotEntity } from '@ridy/database/parking/park-spot.entity';
import { ParkingWalletEntity } from '@ridy/database/parking/parking-wallet.entity';
import { ParkingTransactionEntity } from '@ridy/database/parking/parking-transaction.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ParkSpotEntity,
      ParkingWalletEntity,
      ParkingTransactionEntity,
    ]),
  ],
  providers: [ParkingInsightsService, ParkingInsightsResolver],
})
export class ParkingInsightsModule {}
