import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CampaignCodeEntity } from '@ridy/database/campaign-code.entity';
import { CampaignEntity } from '@ridy/database/campaign.entity';
import { CampaignInsightsService } from './campaign-insights.service';
import { CampaignInsightsResolver } from './campaign-insights.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([CampaignEntity, CampaignCodeEntity])],
  providers: [CampaignInsightsService, CampaignInsightsResolver],
})
export class CampaignInsightsModule {}
