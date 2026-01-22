import {
  NestjsQueryGraphQLModule,
  PagingStrategies,
} from '@ptc-org/nestjs-query-graphql';
import { NestjsQueryTypeOrmModule } from '@ptc-org/nestjs-query-typeorm';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RedisPubSubProvider } from '@ridy/database';
import { DriverTransactionEntity } from '@ridy/database/taxi/driver-transaction.entity';
import { DriverWalletEntity } from '@ridy/database/taxi/driver-wallet.entity';
import { DriverEntity } from '@ridy/database/taxi/driver.entity';
import { TaxiOrderEntity } from '@ridy/database/taxi/taxi-order.entity';
import { ProviderTransactionEntity } from '@ridy/database/provider-transaction.entity';
import { ProviderWalletEntity } from '@ridy/database/provider-wallet.entity';
import { CustomerEntity } from '@ridy/database/customer.entity';
import { RiderTransactionEntity } from '@ridy/database/rider-transaction.entity';
import { RiderWalletEntity } from '@ridy/database/rider-wallet.entity';
import { ServiceCategoryEntity } from '@ridy/database/taxi/service-category.entity';
import { ServiceEntity } from '@ridy/database/taxi/service.entity';
import { PaymentEntity } from '@ridy/database/payment.entity';
import { FirebaseNotificationModule } from '@ridy/order/firebase-notification-service/firebase-notification-service.module';
import { GoogleServicesModule } from '@ridy/order/google-services/google-services.module';
import { SharedOrderService } from '@ridy/order/shared-order.service';
import { SharedProviderService } from '@ridy/order/shared-provider.service';
import { SharedFleetService } from '@ridy/order/shared-fleet.service';
import { RegionModule } from '@ridy/order/region/region.module';
import { SharedRiderService } from '@ridy/order/shared-rider.service';
import { ServiceService } from '@ridy/order/service.service';

import { OrderDTO } from './dto/order.dto';
import { OrderResolver } from './order.resolver';
import { DriverOrderQueryService } from './driver-order.query-service';
import { RedisHelpersModule } from '@ridy/redis/redis-helper.module';
import { CronJobService } from './cron-job.service';
import { DriverModule } from '../driver/driver.module';
import { SharedDriverService } from '@ridy/order/shared-driver.service';
import { OrderService } from './order.service';
import { FleetWalletEntity } from '@ridy/database/taxi/fleet-wallet.entity';
import { FleetTransactionEntity } from '@ridy/database/taxi/fleet-transaction.entity';
import { OrderSubscriptionService } from './order-subscription.service';
import { RiderDTO } from './dto/rider.dto';
import { RequestActivityEntity } from '@ridy/database/taxi/request-activity.entity';
import { FleetEntity } from '@ridy/database/taxi/fleet.entity';
import { ServiceOptionEntity } from '@ridy/database/taxi/service-option.entity';
import { CommonCouponModule } from '@ridy/coupon';
import { ZonePriceEntity } from '@ridy/database/taxi/zone-price.entity';
import { HttpModule } from '@nestjs/axios';
import { OrderCancelReasonEntity } from '@ridy/database/taxi/order-cancel-reason.entity';
import { OrderCancelReasonDTO } from './dto/cancel-reason.dto';
import { RiderReviewEntity } from '@ridy/database/taxi/rider-review.entity';
import { SharedCustomerWalletModule } from '@ridy/customer-wallet';

@Module({
  imports: [
    RedisHelpersModule,
    DriverModule,
    CommonCouponModule,
    SharedCustomerWalletModule,
    TypeOrmModule.forFeature([
      TaxiOrderEntity,
      ServiceCategoryEntity,
      ServiceOptionEntity,
      ServiceEntity,
      CustomerEntity,
      RiderWalletEntity,
      RiderTransactionEntity,
      DriverEntity,
      DriverWalletEntity,
      DriverTransactionEntity,
      ProviderWalletEntity,
      ProviderTransactionEntity,
      FleetEntity,
      FleetWalletEntity,
      FleetTransactionEntity,
      ZonePriceEntity,
      PaymentEntity,
      RiderReviewEntity,
    ]),
    RegionModule,
    HttpModule,
    FirebaseNotificationModule.register(),
    GoogleServicesModule,
    NestjsQueryGraphQLModule.forFeature({
      imports: [
        NestjsQueryTypeOrmModule.forFeature([
          TaxiOrderEntity,
          CustomerEntity,
          RequestActivityEntity,
          OrderCancelReasonEntity,
        ]),
      ],
      pubSub: RedisPubSubProvider.provider(),
      dtos: [{ DTOClass: OrderDTO }],
      resolvers: [
        {
          DTOClass: RiderDTO,
          EntityClass: CustomerEntity,
          read: { disabled: true },
          create: { disabled: true },
          update: { disabled: true },
          delete: { disabled: true },
        },
        {
          DTOClass: OrderCancelReasonDTO,
          EntityClass: OrderCancelReasonEntity,
          read: { one: { disabled: false } },
          create: { disabled: true },
          update: { disabled: true },
          delete: { disabled: true },
          pagingStrategy: PagingStrategies.NONE,
        },
      ],
    }),
  ],
  providers: [
    OrderSubscriptionService,
    SharedOrderService,
    DriverOrderQueryService,
    OrderResolver,
    OrderService,
    ServiceService,
    SharedRiderService,
    SharedDriverService,
    SharedProviderService,
    SharedFleetService,
    RedisPubSubProvider.provider(),
    CronJobService,
  ],
  exports: [DriverOrderQueryService, SharedDriverService],
})
export class OrderModule {}
