import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FeedbackEntity } from '@ridy/database/taxi/feedback.entity';
import { FeedbacksService } from './feedbacks.service';
import { FeedbacksResolver } from './feedbacks.resolver';
import { DriverEntity } from '@ridy/database/taxi/driver.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FeedbackEntity, DriverEntity])],
  providers: [FeedbacksService, FeedbacksResolver],
  exports: [],
})
export class FeedbacksModule {}
